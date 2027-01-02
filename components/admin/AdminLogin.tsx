'use client';
import {useState} from 'react';
import Link from 'next/link';
import BrandLogo from '../BrandLogo';
import PasswordField from './PasswordField';

export async function request(path: string, data: unknown) {
  const r = await fetch('/api/admin/' + path, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(data)});
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw Error(j.error || 'Request failed.');
  return j;
}

export default function AdminLogin({enabled}: {enabled: boolean}) {
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  return (
    <div className="ad-login">
      <div className="ad-login-art">
        <span className="ad-brand ad-company-logo"><BrandLogo /></span>
        <div>
          <span className="ad-kicker">WEBSITE MANAGEMENT PLATFORM</span>
          <h1>Science.<br /> Managed with<br /> <em>precision.</em></h1>
          <p>Content, compliance and commercial enquiries in one secure workspace.</p>
        </div>
        <span>PRIVATE · AUTHORIZED PERSONNEL ONLY</span>
      </div>
      <div className="ad-login-form">
        <span className="ad-kicker">ADMINISTRATION / SIGN IN</span>
        <h2>Welcome back.</h2>
        <p>Sign in with your company administrator account.</p>
        {!enabled && <p role="status" className="ad-alert">CMS is disabled. Configure MongoDB and initialize an administrator first.</p>}
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            setBusy(true);
            setError('');
            try {
              await request('login', Object.fromEntries(new FormData(e.currentTarget)));
              location.assign('/admin/dashboard');
            } catch (err) {
              setError((err as Error).message);
            } finally {
              setBusy(false);
            }
          }}
        >
          <label>Email address<input name="email" type="email" autoComplete="username" required /></label>
          <label>Password<PasswordField name="password" autoComplete="current-password" required /></label>
          <button className="ad-primary" disabled={busy || !enabled}>{busy ? 'Signing in…' : 'Sign in →'}</button>
          {error && <p className="ad-alert" role="alert">{error}</p>}
        </form>
        <Link href="/">← Return to website</Link>
      </div>
    </div>
  );
}
