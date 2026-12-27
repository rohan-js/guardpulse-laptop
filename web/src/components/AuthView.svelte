<script lang="ts">
  import { gp } from '../lib/store.svelte';

  let email = $state('');
  let password = $state('');
  let errorMsg = $state('');
  let submitting = $state(false);

  async function handleSignIn(): Promise<void> {
    errorMsg = '';
    if (!email.trim() || !password) {
      errorMsg = 'Email and password are required.';
      return;
    }
    submitting = true;
    try {
      await gp.signIn(email, password);
    } catch (e) {
      errorMsg = (e as Error).message || 'Sign-in failed.';
    } finally {
      submitting = false;
    }
  }

  async function handleSignUp(): Promise<void> {
    errorMsg = '';
    if (!email.trim() || password.length < 6) {
      errorMsg = 'Enter an email and a password of at least 6 characters.';
      return;
    }
    submitting = true;
    try {
      await gp.signUp(email, password);
    } catch (e) {
      errorMsg = (e as Error).message || 'Account creation failed.';
    } finally {
      submitting = false;
    }
  }
</script>

<div class="auth-wrap">
  <img src="/icon.svg" alt="GuardPulse logo" class="logo" />
  <h1>GuardPulse</h1>
  <p class="subtitle">
    Real-time parental control console for Windows laptops. Sign in to manage rules, monitor activity, and respond to requests from anywhere.
  </p>

  <form
    class="card auth-card"
    onsubmit={(e) => {
      e.preventDefault();
      void handleSignIn();
    }}
  >
    <div class="field">
      <label for="gp-email">Email</label>
      <input
        id="gp-email"
        type="email"
        autocomplete="username"
        placeholder="parent@example.com"
        bind:value={email}
        disabled={submitting}
      />
    </div>
    <div class="field">
      <label for="gp-password">Password</label>
      <input
        id="gp-password"
        type="password"
        autocomplete="current-password"
        placeholder="••••••••"
        bind:value={password}
        disabled={submitting}
      />
    </div>

    {#if errorMsg}
      <p class="err-text small" role="alert" style="margin: -4px 0 12px;">{errorMsg}</p>
    {/if}

    <div class="row">
      <button type="submit" class="primary" disabled={submitting}>
        {submitting ? 'Signing in…' : 'Sign in'}
      </button>
      <button type="button" class="ghost" onclick={handleSignUp} disabled={submitting}>
        Create account
      </button>
    </div>

    <p class="faint small" style="margin: 16px 0 0;">
      Connected directly to Firebase Realtime Database (<span class="mono">guardpulse-laptop-sg</span>) over WebSockets.
    </p>
  </form>
</div>

<style>
  .auth-wrap {
    max-width: 430px;
    margin: 48px auto;
    padding: 0 16px;
    text-align: center;
  }
  .logo {
    width: 68px;
    height: 68px;
    border-radius: 16px;
    box-shadow: var(--shadow-md);
  }
  h1 {
    margin: 14px 0 6px;
    font-size: 28px;
    font-weight: 800;
    letter-spacing: -0.025em;
    color: var(--primary);
  }
  .subtitle {
    margin: 0 0 22px;
    font-size: 13.5px;
    color: var(--muted);
  }
  .auth-card {
    text-align: left;
    padding: 22px;
  }
  .auth-card input {
    width: 100%;
  }
</style>
