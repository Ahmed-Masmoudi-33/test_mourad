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

## Tic-Tac-Toe (SCRUM-6)

A standalone two-player tic-tac-toe game lives in `tictactoe/`. It uses vanilla HTML, CSS, and JavaScript with no build step and does not affect the Next.js auth demo above.

### How to play locally

**Option A — open directly in a browser:**

Open `tictactoe/index.html` in Chrome, Firefox, or Safari.

**Option B — serve statically:**

```bash
# from the tictactoe folder
npx serve .
# or
python3 -m http.server 8080
```

Then open the URL shown in the terminal (e.g. `http://localhost:8080`).

### Game rules

- Two players alternate **X** and **O**; X goes first.
- Click a cell (or focus it and press Enter/Space) to place a mark.
- First player to get three in a row (horizontal, vertical, or diagonal) wins.
- If the board fills with no winner, the game is a draw.
- **New Game** clears the board but keeps session scores.
- **Reset Score** zeroes X wins, O wins, and draws, then starts a fresh board.

### Manual test checklist

- [ ] Turns alternate X → O → X …
- [ ] Clicks on occupied cells are ignored
- [ ] Clicks after win or draw are ignored
- [ ] Each win pattern (3 rows, 3 columns, 2 diagonals) is detected and highlighted
- [ ] Draw is detected when the board is full
- [ ] Score counters update only when a round ends
- [ ] **New Game** resets the board but preserves scores
- [ ] **Reset Score** zeroes all counters
- [ ] Layout is usable on mobile and desktop
- [ ] Cells are keyboard-accessible (Tab, Enter, Space)
- [ ] `npm run dev` for the Next.js app still works unchanged
