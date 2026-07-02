# /career-import — Import Profile from Resume or URL

Import career data from a resume (text/PDF), LinkedIn URL, or pasted text into the structured profile.

## Usage

```
/career-import                    # Prompts for text input
/career-import resume.pdf         # Parse a PDF file
/career-import https://linkedin.com/in/username  # Scrape public profile
```

## Behavior

1. Accept input: pasted text, file path (PDF/MD/TXT), or URL
2. If URL: fetch the page HTML, strip tags, extract text
3. If PDF: read the file (Claude can read PDFs directly)
4. Extract structured data using AI:
   - first_name, last_name, email, phone, location
   - current_company, current_title
   - linkedin_url, github_url
   - years_of_experience, education (university, degree, field, year)
   - summary, skills
   - experience entries (company, title, dates, highlights)
5. Read existing profile from `~/.career-agent/profile.json`
6. Merge extracted data — fill empty fields only, preserve existing data
7. Show the user what was extracted and what was merged
8. Ask for confirmation before saving

## Extraction Prompt

When extracting from text, use this system prompt:

"Parse this resume/profile text. Extract structured fields: first_name, last_name, email, phone, location (city/state/country), current_company, current_title, linkedin_url, github_url, years_of_experience, education (array of {university, degree, field, year}), skills (array), summary, experience (array of {company, title, start, end, highlights[]}). Be precise — extract actual data, don't fabricate."

## Important

- Only fill empty profile fields — never overwrite existing data without asking
- Show a diff of what will change before saving
- If extracting from URL, warn that the page may not contain all data (especially LinkedIn which requires login for full profiles)
