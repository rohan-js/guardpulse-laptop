package com.guardpulse.parentcontrol.parent.core.di

import android.content.Context
import com.guardpulse.parentcontrol.parent.core.preferences.ParentPreferences
import dagger.Module
import dagger.Provides
import dagger.hilt.InstallIn
import dagger.hilt.android.qualifiers.ApplicationContext
import dagger.hilt.components.SingletonComponent
import javax.inject.Singleton

@Module
@InstallIn(SingletonComponent::class)
object AppModule {
    @Provides
    @Singleton
    fun provideParentPreferences(
        @ApplicationContext context: Context
    ): ParentPreferences = ParentPreferences(context)
}
