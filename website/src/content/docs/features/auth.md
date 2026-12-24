---
title: Authentication
description: Demo sign-in, registration, password reset and profile screens.
---

:::caution[Demo only]
These screens check no credentials and protect nothing. Connect a real identity service before you
use them in a product.
:::

![Sign-in screen with a notice that it is a demonstration](../../../../../doc/screenshots/desktop/sign-in.webp)

| Screen | Route | What it does |
|---|---|---|
| Login | `/auth/login` | Accepts any valid email and a password of 8 or more characters |
| Register | `/auth/register` | Validates the form, then signs you in |
| Forgot Password | `/auth/forgot-password` | Shows the "check your inbox" state; no email is sent |
| Reset Password | `/auth/reset-password` | Checks that both passwords match |
| Profile | `/auth/profile` | Edits the demo user's name, email and bio |

The demo session keeps the name, email, bio and sign-in time on the device. Passwords are never
stored.

## Connect a real service

- `src/stores/session.ts` holds the session. Replace `signIn`, `signOut` and `updateProfile` with
  calls to your service.
- `src/pages/auth/AuthPage.vue` holds the screens.
- The app's content security policy allows only local sources. Add your service's address in
  `src-tauri/tauri.conf.json`.
- No route requires a sign-in. Add a guard in `src/router/index.ts` if yours should.
