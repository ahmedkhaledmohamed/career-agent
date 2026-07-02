# /career-resume — Generate Resume from Profile

Generate a PDF-ready HTML resume from the user's profile. Supports PM and EM variants.

## Usage

```
/career-resume pm          # Product Manager variant
/career-resume em          # Engineering Manager variant
/career-resume pm stripe   # PM variant tailored for Stripe
```

## Behavior

1. Read profile from `~/.career-agent/profile.json`
2. Read the resume template from `~/.career-agent/templates/resume-template.html`
3. Fill in the template with profile data, replacing all `{{PLACEHOLDER}}` markers
4. If a company name is provided, tailor bullet points to emphasize relevant experience
5. Write the output to `~/.career-agent/resumes/{variant}-resume.html`
6. Tell the user to open in Chrome → Cmd+P → Save as PDF (Margins: None, Background graphics: ON)

## Template Layout

Two-column: dark sidebar (2.3in) with contact/skills/education + white main column with summary/experience.

### PM Variant Emphasis
- Summary: lead with product outcomes (strategy, governance, measurement, stakeholder alignment)
- EM experience framed as product-adjacent ("operated across product and engineering boundaries")
- Side projects: 1-line mention + portfolio link at bottom (optional)

### EM Variant Emphasis
- Summary: lead with team outcomes (scaling orgs, mentoring, hiring, retention)
- Current PM role: explain EM→PM transition in first bullet
- Side projects: omit (signals IC desire to EM recruiters)

## Resume Content Rules (learned from recruiter audit)

- Use actual job titles (must match LinkedIn/HR verification)
- Include company tenure ("3 years 9 months at Spotify")
- No inflated metrics — only claim what you personally did
- Use "we" for team achievements, not "I established"
- Cut "Regularly briefed director-level leadership" (everyone does this)
- No more than 6 bullets per role
- Quantify outcomes where possible
- Earlier roles: 1 line each with company context (city, type)

## Profile Fields → Resume Mapping

| Profile field | Resume location |
|---------------|----------------|
| personal.first_name + last_name | Sidebar: h1 name |
| personal.current_title | Sidebar: headline |
| personal.email/phone/location | Sidebar: contact |
| links.* | Sidebar: contact links |
| professional.summary | Main: Summary section |
| professional.skills | Sidebar: skill sections |
| education[] | Sidebar: Education |
| work_authorization.status | Sidebar: Status |
| demographics.* | NOT on resume |
| materials.how_did_you_hear | NOT on resume |

## Important

- The user's experience/jobs are NOT in profile.json — they need to be provided or pulled from case studies in `~/.career-agent/case-studies/`
- If no experience data exists, ask the user to describe their roles interactively
- Store generated experience content in the profile for reuse
