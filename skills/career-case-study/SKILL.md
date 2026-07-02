# /career-case-study — Create Structured Case Study

Transform a freeform description of a project or achievement into a structured case study.

## Usage

```
/career-case-study                # Interactive — prompts for description
/career-case-study "At Spotify, I led the incident response when..."
```

## Behavior

1. Accept freeform text describing a project, achievement, or challenge
2. Extract and structure into: title, company, role, situation, approach, decisions (with rationale + outcome), metrics, reflections, skills tags
3. Save to `~/.career-agent/case-studies/{slug}.md` as structured markdown
4. These case studies are used by `/career-match`, `/career-fit`, and `/career-apply`

## Output Structure

```markdown
# {Title}

**Company**: {Company} | **Role**: {Role}

## Situation
{2-3 sentences — context and problem}

## Approach
{2-3 sentences — strategy and method}

## Key Decisions
1. **{Decision}** — {Rationale} → {Outcome}
2. **{Decision}** — {Rationale} → {Outcome}

## Metrics
- {metric}: {value}

## Reflections
{1-2 sentences — what was learned}

## Skills
{comma-separated skill tags}
```

## Important

- Be specific and concrete — avoid generic language
- Decisions should show trade-offs and alternatives considered
- Metrics should be quantified where possible
- Skills tags are used for matching — be precise
