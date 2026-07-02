# /career-digest — Daily Job Digest Email

Set up and send a daily digest of top matching jobs to your email.

## Usage

```
/career-digest setup              # Configure email settings
/career-digest send               # Send a digest now
/career-digest test               # Send a test email
```

## Behavior

### Setup
1. Ask for: recipient email, sender email, sender app password (Gmail)
2. Save to `~/.career-agent/config.json`
3. Test the connection

### Send
1. Read cached jobs from `~/.career-agent/jobs.json`
2. Read profile for matching criteria
3. Score top 10 matches
4. Render HTML email with job cards + match scores
5. Send via SMTP (Gmail)

## Email Format

HTML email with:
- Date header
- Top 10 matching jobs as cards (title, company, location, match %, link)
- "View All Jobs" button linking to the website (if configured)
- Footer with unsubscribe link

## SMTP Configuration

Uses Gmail SMTP:
- Host: smtp.gmail.com
- Port: 587
- Auth: email + app password (NOT regular password)
- App password: generated at myaccount.google.com/apppasswords

## Important

- Requires `nodemailer` — install via `npm install nodemailer` if not present
- Store credentials in config.json, NOT in the profile
- For scheduled daily sends, suggest using cron or Claude Code's /schedule
