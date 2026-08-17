# test_mourad — Auth Demo (SCRUM-3)

A Next.js 14 App Router application with a two-page authentication flow: login and a protected welcome page.

## Features

- Login page with email/username + password fields
- Client-side validation with inline field errors (zod)
- Server-side credential check via environment variables
- Encrypted httpOnly session cookies (iron-session)
- Protected `/welcome` route with middleware redirect
- Session persists across page refreshes
- Logout destroys the session cookie

## Setup

```bash
npm install
cp .env.example .env
# Edit .env with your demo credentials and a SESSION_SECRET (min 32 chars)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Demo credentials

Configure in `.env` (never commit real values):

| Variable | Description |
|----------|-------------|
| `DEMO_USER` | Accepted email or username |
| `DEMO_PASSWORD` | Matching password |
| `SESSION_SECRET` | iron-session encryption key (≥ 32 characters) |

## Routes

| Route | Access |
|-------|--------|
| `/` | Redirects to `/login` or `/welcome` |
| `/login` | Public login form |
| `/welcome` | Protected — requires valid session |
| `POST /api/auth/login` | Authenticate and set session cookie |
| `POST /api/auth/logout` | Destroy session cookie |

## Security notes

- Passwords are never logged, placed in URLs, or stored client-side
- Credentials are validated server-side against env vars only
- Session cookies are `httpOnly`, `sameSite=lax`, and `secure` in production

## Manual verification

1. Submit empty or invalid fields → inline validation errors appear
2. Submit wrong credentials → generic "Invalid username or password" message
3. Submit valid credentials → redirect to `/welcome` with "Welcome here" heading
4. Visit `/welcome` without a session → redirect to `/login`
5. Refresh `/welcome` → user stays logged in
6. Sign out → redirect to `/login`, `/welcome` is blocked again

## Python script (SCRUM-8)

A minimal hello-world script lives at the repository root.

```bash
python3 hello.py
```

Expected output:

```
hello world
```

## Python script (SCRUM-9)

A Fibonacci demo script with recursive, dynamic-programming, and iterative implementations lives at the repository root.

```bash
python3 fibonacci.py
```

Expected output (excerpt):

```
Fibonacci (0-indexed: F(0)=0, F(1)=1)
----------------------------------------
n=0:
  fib_recursive(n) = 0
  fib_dp(n) = 0
  fib_iterative(n) = 0
  => OK — all methods agree

n=5:
  fib_recursive(n) = 5
  fib_dp(n) = 5
  fib_iterative(n) = 5
  => OK — all methods agree

n=10:
  fib_recursive(n) = 55
  fib_dp(n) = 55
  fib_iterative(n) = 55
  => OK — all methods agree
```
