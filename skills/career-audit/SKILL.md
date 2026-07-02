# /career-audit — Recruiter-Perspective Resume Audit

Review a resume from a tech recruiter and hiring manager perspective. Flag issues, suggest improvements.

## Usage

```
/career-audit                     # Audit the PM resume
/career-audit em                  # Audit the EM resume
/career-audit resume.pdf          # Audit an uploaded file
```

## Behavior

1. Read the resume (from `~/.career-agent/resumes/` or provided file)
2. Audit against these criteria:
   - **Identity consistency**: Does the resume tell one clear story? PM or EM, not both.
   - **Title accuracy**: Do titles match what LinkedIn/HR would verify?
   - **Metric quality**: Are outcomes quantified? Numbers > adjectives.
   - **Attribution honesty**: "I" vs "we" — is credit taken appropriately?
   - **Bullet density**: No more than 6-8 per role. Most impactful first.
   - **Side projects**: Supporting evidence (15%), not the lead (50%).
   - **ATS compatibility**: Will it parse correctly? Single column preferred.
   - **Company tenure**: Stability signals present?
   - **Gaps**: Any unexplained employment gaps?
   - **Red flags**: Title inflation, keyword stuffing, generic bullets

3. Output a graded audit with specific fixes

## Output Format

```
Resume Audit: PM Variant
Grade: B+

Issues Found:
❌ [Critical] Summary says "12 years leading platforms" — not accurate
⚠️ [Warning] 8 bullets on current role — cut to 6
⚠️ [Warning] "Regularly briefed leadership" — generic, remove
✅ [Good] Company tenure shown
✅ [Good] Honest attribution with "we"

Suggested Changes:
1. Summary line 1: change to "12 years across engineering, management, and product"
2. Cut bullets 7-8 from current role
3. Add quantified outcome to Delivery Hero EM role
```

## Important

- Be critical, not kind. A real recruiter spends 6 seconds on this.
- Flag anything that would make a recruiter pause or skip
- Compare against LinkedIn if profile.json has linkedin_url
