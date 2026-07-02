# Career Agent

AI-powered career management for Claude Code. Build your profile, generate resumes, find matching jobs, and auto-prepare applications — all from the command line.

## Install

```bash
npx career-agent@latest
```

## Commands

| Command | What it does |
|---------|-------------|
| `/career-profile` | Build or update your career profile interactively |
| `/career-resume pm` | Generate a PM resume from your profile |
| `/career-resume em` | Generate an EM resume from your profile |
| `/career-import` | Import from resume text, PDF, or LinkedIn URL |
| `/career-jobs greenhouse anthropic` | Pull jobs from Anthropic's Greenhouse board |
| `/career-match <job-url>` | Score a job against your profile (bilateral) |
| `/career-apply <job-url>` | Prepare application — scrape form, match fields, generate cover letter |
| `/career-fit <job-url>` | Generate fit narrative mapping case studies to job requirements |
| `/career-case-study` | Create a structured case study from a description |
| `/career-audit` | Recruiter-perspective resume audit |
| `/career-digest setup` | Set up daily job digest email |

## How It Works

- **Profile**: Stored locally at `~/.career-agent/profile.json` — your structured career data
- **Case Studies**: Markdown files in `~/.career-agent/case-studies/` — structured achievements
- **Jobs**: Cached in `~/.career-agent/jobs.json` — pulled from public ATS APIs
- **Answers**: `~/.career-agent/answers.json` — reusable answers for application forms
- **Resumes**: Generated HTML in `~/.career-agent/resumes/` — print to PDF from browser

No database, no server, no API keys. Claude is the AI. Everything runs locally.

## Supported Job Boards

All use public APIs — no authentication needed:

- **Greenhouse** — `boards-api.greenhouse.io` (Stripe, Anthropic, Datadog, etc.)
- **Lever** — `api.lever.co` (Shopify, Figma, etc.)
- **Ashby** — `api.ashbyhq.com` (Supabase, Linear, OpenAI, etc.)
- **Workable** — `apply.workable.com` (Revolut, etc.)
- **SmartRecruiters** — `api.smartrecruiters.com` (Shopify, Visa, etc.)

## Resume Template

Two-column, ATS-friendly, print-ready. Dark sidebar + white main column. Fits 1 page at letter size. Open in Chrome → Cmd+P → Save as PDF.

## Getting Started

```bash
# 1. Install
npx career-agent@latest

# 2. Build your profile
/career-profile

# 3. Import from existing resume (optional)
/career-import resume.pdf

# 4. Generate a resume
/career-resume pm

# 5. Find jobs
/career-jobs greenhouse anthropic

# 6. Score a match
/career-match "Product Manager - AI"

# 7. Prepare application
/career-apply https://jobs.ashbyhq.com/supabase/...
```

## License

MIT
