package com.guardpulse.parentcontrol.parent

import org.junit.After
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Before
import org.junit.Test
import java.util.Calendar
import java.util.TimeZone

class ParentChartsTest {
    private lateinit var originalTimeZone: TimeZone

    @Before
    fun pinUtcTimeZone() {
        originalTimeZone = TimeZone.getDefault()
        TimeZone.setDefault(TimeZone.getTimeZone("UTC"))
    }

    @After
    fun restoreTimeZone() {
        TimeZone.setDefault(originalTimeZone)
    }

    private fun makeEntry(
        id: String,
        appKey: String,
        appLabel: String,
        startedAt: Long,
        endedAt: Long
    ) = ActivityHistoryEntry(
        id = id,
        type = "app",
        appKey = appKey,
        appLabel = appLabel,
        title = null,
        subtitle = null,
        startedAt = startedAt,
        endedAt = endedAt,
        lastPositionMs = null,
        durationMs = (endedAt - startedAt).coerceAtLeast(0L),
        playbackState = null,
        confidence = null
    )

    @Test
    fun buildDailyBucketsReturnsRequestedDaysAndClipsAcrossMidnight() {
        val cal = Calendar.getInstance().apply {
            set(2026, Calendar.SEPTEMBER, 10, 12, 0, 0)
            set(Calendar.MILLISECOND, 0)
        }
        val serverNow = cal.timeInMillis

        val midnightCal = Calendar.getInstance().apply {
            set(2026, Calendar.SEPTEMBER, 10, 0, 0, 0)
            set(Calendar.MILLISECOND, 0)
        }
        val midnight = midnightCal.timeInMillis
        val records = listOf(
            makeEntry(
                id = "1",
                appKey = "C:\\Apps\\chrome.exe",
                appLabel = "Chrome",
                startedAt = midnight - 30 * 60_000L,
                endedAt = midnight + 15 * 60_000L
            ),
            makeEntry(
                id = "2",
                appKey = "C:\\Apps\\roblox.exe",
                appLabel = "Roblox",
                startedAt = midnight + 2 * 3_600_000L,
                endedAt = midnight + 2 * 3_600_000L + 20 * 60_000L
            )
        )

        val buckets7 = buildDailyBuckets(records, serverNow, days = 7)
        assertEquals(7, buckets7.size)
        assertEquals("2026-09-09", buckets7[5].dayKey)
        assertEquals(30 * 60_000L, buckets7[5].totalMs)
        assertEquals("2026-09-10", buckets7[6].dayKey)
        assertEquals(35 * 60_000L, buckets7[6].totalMs)
        assertEquals(15 * 60_000L, buckets7[6].appBreakdownMs["C:\\Apps\\chrome.exe"])
        assertEquals(20 * 60_000L, buckets7[6].appBreakdownMs["C:\\Apps\\roblox.exe"])

        val buckets30 = buildDailyBuckets(records, serverNow, days = 30)
        assertEquals(30, buckets30.size)
    }

    @Test
    fun buildHourlyDistributionSlicesAcrossHourBoundaries() {
        val cal = Calendar.getInstance().apply {
            set(2026, Calendar.SEPTEMBER, 10, 14, 45, 0)
            set(Calendar.MILLISECOND, 0)
        }
        val start = cal.timeInMillis
        val end = start + 30 * 60_000L // 14:45 -> 15:15

        val hourly = buildHourlyDistribution(
            listOf(makeEntry("h1", "C:\\Apps\\app.exe", "App", start, end))
        )
        assertEquals(24, hourly.size)
        assertEquals(15 * 60_000L, hourly[14].totalMs)
        assertEquals(15 * 60_000L, hourly[15].totalMs)
        assertEquals(0L, hourly[13].totalMs)
    }

    @Test
    fun buildTopAppsAndWeeklyDigestSummarizeCorrectly() {
        val cal = Calendar.getInstance().apply {
            set(2026, Calendar.SEPTEMBER, 10, 10, 0, 0)
            set(Calendar.MILLISECOND, 0)
        }
        val base = cal.timeInMillis
        val records = listOf(
            makeEntry("1", "com.a", "Alpha", base, base + 40 * 60_000L),
            makeEntry("2", "com.b", "Beta", base + 60 * 60_000L, base + 70 * 60_000L),
            makeEntry("3", "com.a", "Alpha", base + 120 * 60_000L, base + 140 * 60_000L)
        )
        val top = buildTopApps(records, limit = 5)
        assertEquals(2, top.size)
        assertEquals("com.a", top[0].packageName)
        assertEquals(60 * 60_000L, top[0].totalMs)
        assertEquals("com.b", top[1].packageName)

        val buckets = buildDailyBuckets(records, base, days = 7)
        val digest = buildWeeklyDigest(buckets, records)
        assertEquals(70 * 60_000L, digest.totalMs)
        assertEquals(10 * 60_000L, digest.dailyAverageMs)
        assertEquals("Alpha", digest.topAppLabel)
        assertEquals(1, digest.activeDays)

        val emptyDigest = buildWeeklyDigest(buildDailyBuckets(emptyList(), base, 7), emptyList())
        assertEquals(0L, emptyDigest.totalMs)
        assertNull(emptyDigest.topAppLabel)
        assertNull(emptyDigest.peakDayLabel)
    }

    @Test
    fun overlappingIntervalsAreMergedInDailyBucketsAndTopApps() {
        val cal = Calendar.getInstance().apply {
            set(2026, Calendar.SEPTEMBER, 10, 10, 0, 0)
            set(Calendar.MILLISECOND, 0)
        }
        val base = cal.timeInMillis
        val records = listOf(
            makeEntry("1", "com.a", "Alpha", base, base + 30 * 60_000L),
            makeEntry("2", "com.a", "Alpha", base + 15 * 60_000L, base + 45 * 60_000L),
            makeEntry("3", "com.b", "Beta", base + 20 * 60_000L, base + 40 * 60_000L)
        )
        val buckets = buildDailyBuckets(records, base, days = 1)
        assertEquals(45 * 60_000L, buckets[0].totalMs)
        assertEquals(45 * 60_000L, buckets[0].appBreakdownMs["com.a"])
        assertEquals(20 * 60_000L, buckets[0].appBreakdownMs["com.b"])

        val top = buildTopApps(records, limit = 5)
        assertEquals(45 * 60_000L, top[0].totalMs)
        assertEquals(20 * 60_000L, top[1].totalMs)
    }

    @Test
    fun parentAppModelHoldsBlockableMetadata() {
        val app = ParentApp(
            packageName = "C:\\Apps\\game.exe",
            label = "Game",
            blockable = true,
            protectedReason = null
        )
        assertEquals("Game", app.label)
        assertEquals(true, app.blockable)
        assertNull(app.protectedReason)
    }
}
