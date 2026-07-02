# /career-apply — Prepare Application for a Job

Scrape the application form, match fields against profile, identify gaps, generate cover letter.

## Usage

```
/career-apply <job-url>           # Prepare application for this job
/career-apply <job-title>         # Find in cached jobs and prepare
```

## Behavior

1. Identify the ATS type from the URL (Greenhouse, Ashby, Lever)
2. Scrape the application form fields (see Form Scraping below)
3. Read profile from `~/.career-agent/profile.json`
4. Read answer bank from `~/.career-agent/answers.json`
5. Match each form field against profile data and answer bank
6. Identify gaps — required fields that can't be auto-filled
7. If gaps exist: show them and ask the user to provide answers (save to answer bank)
8. Generate a tailored cover letter based on the job description + profile
9. Output: readiness status, matched fields, gaps, cover letter

## Form Scraping

### Greenhouse
`GET https://boards-api.greenhouse.io/v1/boards/{token}/jobs/{id}` → parse `questions[]`

### Lever
Standard form — hardcoded fields: first_name, last_name, email, phone, resume, linkedin, cover_letter

### Ashby
Client-rendered forms — may not be scrapable. Fall back to standard Ashby fields: name, email, phone, resume, linkedin, cover_letter, location

## Field Matching Priority

1. Direct profile field match (first_name → profile.personal.first_name)
2. Answer bank match (normalized question → saved answer)
3. Pattern match (work authorization regex, demographics regex, how-heard regex)
4. Default values (demographics → "Decline to self-identify")

## Answer Bank

When the user provides an answer for a gap, save it to `~/.career-agent/answers.json`:
```json
{
  "how did you hear about us?": "Company website",
  "are you authorized to work in this country?": "Yes",
  "salary expectations": "200,000 - 280,000 CAD"
}
```

This grows over time — each new answer makes future applications more auto-fillable.

## Cover Letter Generation

Generate a 3-4 paragraph cover letter that:
1. Leads with professional track record at scale (not side projects)
2. Connects specific experience to the job's requirements
3. Mentions relevant case studies if they exist
4. Is genuine and specific — no generic filler

Read case studies from `~/.career-agent/case-studies/` for evidence.

## Important

- Never fabricate profile data — only use what's in the profile
- Save generated cover letter to `~/.career-agent/resumes/{company}-cover-letter.md`
- The answer bank is the key to reducing friction over time
