# /career-jobs — Search Jobs from ATS Boards

Connect to job boards and pull listings. No API keys needed — uses public ATS APIs.

## Usage

```
/career-jobs greenhouse anthropic     # Pull Anthropic's Greenhouse jobs
/career-jobs ashby supabase           # Pull Supabase's Ashby jobs
/career-jobs lever shopify            # Pull Shopify's Lever jobs
/career-jobs workable revolut         # Pull Revolut's Workable jobs
/career-jobs smartrecruiters Shopify  # Pull Shopify's SmartRecruiters jobs
/career-jobs search "product manager toronto"  # Search cached jobs
```

## Board APIs (public, no auth)

| Board | Endpoint | Identifier |
|-------|----------|------------|
| Greenhouse | `https://boards-api.greenhouse.io/v1/boards/{token}/jobs?content=true` | Company slug from URL: boards.greenhouse.io/**anthropic** |
| Lever | `https://api.lever.co/v0/postings/{slug}` | Company slug from URL: jobs.lever.co/**shopify** |
| Ashby | `https://api.ashbyhq.com/posting-api/job-board/{id}` | Board ID from URL: jobs.ashbyhq.com/**supabase** |
| Workable | `https://apply.workable.com/api/v1/widget/accounts/{subdomain}` | Subdomain from URL: apply.workable.com/**revolut** |
| SmartRecruiters | `https://api.smartrecruiters.com/v1/companies/{id}/postings` | Company ID from URL: jobs.smartrecruiters.com/**Shopify** |

## Behavior

1. Fetch jobs from the specified board API using `curl` or `fetch`
2. Parse the response — each board returns different JSON structures
3. Normalize to common format: `{id, title, company, location, url, description, source}`
4. Save to `~/.career-agent/jobs.json` (append, deduplicate by title+company)
5. Display results with title, company, location
6. If `search` subcommand: filter cached jobs by keyword

## Job Filtering

When displaying results, apply smart filters based on profile preferences:
- If profile has `target_roles`, highlight matching titles
- If profile has `preferred_locations`, highlight matching locations
- Show total count + filtered count

## Important

- Jobs are cached locally — no database needed
- Dedup by combining title+company as a key
- Add `first_seen` timestamp to each job
- The `description` field contains HTML — strip tags when displaying
