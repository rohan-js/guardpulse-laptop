# GuardPulse Laptop Cloud Functions (Optional)

> **Optional — not required on the Spark free tier.**
> GuardPulse Laptop runs completely on Firebase Spark (`$0/month`) using client-side RTDB listeners and Android's `ParentMonitorService`. Only deploy this directory if you later upgrade `guardpulse-laptop-sg` to the **Blaze** pay-as-you-go plan.

## What's included

All functions target Cloud Functions v2 in `asia-southeast1` (Node 24, TypeScript):

- **`onUnlockRequestCreated`** — sends a high-priority FCM push alert to the device owner and co-owners when `/devices/{deviceId}/unlockRequests/{requestId}` is created.
- **`onTamperEventCreated`** — sends a high-priority FCM push alert when `/devices/{deviceId}/tamperEvents/{eventId}` is created.
- **`nightlyRetentionAndRollup`** — runs daily at `03:00 UTC` to prune `tamperEvents` and `unlockRequests` older than 30 days and stamp `state/lastRollupAt`.

## Local typecheck & build

```bash
npm --prefix functions ci
npm --prefix functions run build
```

## Deploying (Blaze plan only)

1. Upgrade the Firebase project to **Blaze** (set a low monthly budget alert, e.g. `$1`).
2. Add a `"functions"` entry to root `firebase.json`:
   ```json
   "functions": {
     "source": "functions",
     "runtime": "nodejs24"
   }
   ```
3. Store Android FCM registration tokens at `users/{uid}/fcmTokens/{token}: true`.
4. Deploy:
   ```bash
   firebase deploy --only functions --project guardpulse-laptop-sg
   ```
