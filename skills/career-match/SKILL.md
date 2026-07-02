# /career-match — Score a Job Against Your Profile

Compute a bilateral match score between your profile and a job posting.

## Usage

```
/career-match <job-url>           # Match against a URL
/career-match <job-title>         # Match against a cached job by title
```

## Behavior

1. Read profile from `~/.career-agent/profile.json`
2. Read case studies from `~/.career-agent/case-studies/`
3. Get the job description — either fetch from URL or find in cached `jobs.json`
4. Compute bilateral match:
   - **Candidate → Job**: How well does the profile fit what the job needs?
   - **Job → Candidate**: How well does the job fit what the candidate wants?
5. Output: overall score (0-100%), strengths, gaps, concerns, verdict

## Matching Dimensions

### Candidate → Job (weighted 60%):
- Skills match (from profile.professional.skills vs JD requirements)
- Experience level (years, seniority)
- Domain match (industry, platform type)
- Location match (profile.job_preferences.preferred_locations vs job location)

### Job → Candidate (weighted 40%):
- Role type match (profile.job_preferences.target_roles)
- Salary range match (if disclosed)
- Work style match (remote, company size, product stage)
- Deal breakers (profile.job_preferences vs job constraints)

## Output Format

```
Match: 85% (Strong Match)

Candidate → Job (90%):
  + 700M user platform experience maps directly to this role's scale
  + 6 years EM background matches "technical depth" requirement
  - No experience with their specific tech stack (Rust)

Job → Candidate (78%):
  + Remote-friendly, matches Toronto preference
  + Platform team at dev tools company (target segment)
  - Salary range not disclosed

Summary: Strong technical and domain fit. The EM-to-PM bridge
is an asset for this role. Location works. Worth applying.
```

## Important

- Use the profile's case studies as evidence for matching — reference specific projects
- Be honest about gaps — don't inflate the match
- Consider company size and stage when evaluating fit
- Save match results to `~/.career-agent/jobs.json` alongside the job entry
