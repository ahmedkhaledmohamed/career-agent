# /career-fit — Generate Fit Narrative

Create a structured fit narrative that maps your case studies and experience to a job's requirements.

## Usage

```
/career-fit <job-url>             # Generate fit narrative for this job
/career-fit <job-title>           # Find in cached jobs
```

## Behavior

1. Get the job description (fetch URL or find in cache)
2. Extract structured requirements from the JD (must-have, nice-to-have, inferred)
3. Read case studies from `~/.career-agent/case-studies/`
4. Read profile from `~/.career-agent/profile.json`
5. Map each requirement to the most relevant case study or experience
6. Generate overall narrative (3-4 paragraphs)
7. Save to `~/.career-agent/resumes/{company}-fit-narrative.md`

## Output Format

```
# Fit Narrative: Product Manager - AI @ Supabase

## Overall (85% confidence)

[3-4 paragraph narrative connecting experience to requirements]

## Requirement Mapping

[high] "7+ years product management on developer tools"
  → Spotify messaging platform (700M users, 20+ teams) — platform PM at scale
  
[high] "Technical enough to dive in"
  → Built analytics tools, BigQuery pipelines, knowledge systems hands-on

[medium] "Clear point of view on agent-friendly infrastructure"
  → Published PM-AI-Partner framework on npm; runs autonomous AI agent
```

## Important

- Lead with professional track record, not side projects (60/25/15 weighting)
- Be honest about gaps — "medium" or "low" confidence where evidence is weak
- Reference specific case studies by name
- The narrative should be shareable — something the user can send to a hiring manager
