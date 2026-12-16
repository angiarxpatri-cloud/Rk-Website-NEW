# V7 — Authentication

30-minute server-side inactivity, 8-hour absolute expiry, opaque hashed tokens, credential-stamp and role checks. V6 sessions expire on upgrade. Polling does not renew sessions; reauth on user changes. Test login, logout, password changes, revoked and expired sessions; password reset, TOTP and recovery codes not implemented.
