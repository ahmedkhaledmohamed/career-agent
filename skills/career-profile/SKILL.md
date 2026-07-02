# /career-profile — Build or Update Career Profile

Build or update the user's career profile interactively. The profile is stored at `~/.career-agent/profile.json`.

## Behavior

1. Read the current profile from `~/.career-agent/profile.json`
2. If `_initialized` is false, run the full guided wizard (5 steps)
3. If already initialized, show current profile summary and ask what to update
4. After changes, write back to `~/.career-agent/profile.json`

## Guided Wizard (for new profiles)

### Step 1: "Who are you?"
Ask for: first_name, last_name, email, phone, current_title, current_company, location (city/state/country)

### Step 2: "Your links"
Ask for: linkedin_url, github_url, portfolio_url, personal_website

### Step 3: "Work authorization"
Ask for: work authorization status (dropdown: Canadian Citizen, Permanent Resident, Work Permit, US Citizen, US Green Card, Require Sponsorship), visa sponsorship needed, citizenship

### Step 4: "What are you looking for?"
Ask for: target roles (multi-select), preferred locations, salary range + currency, notice period, willing to relocate

### Step 5: "Your background"
Ask for: years of experience, skills (comma-separated), summary (2-3 sentences), education entries

## Profile Schema

Use the schema from `~/.career-agent/templates/profile-schema.json` as the structure.

## Important

- Always preserve existing data when updating — only overwrite fields the user explicitly changes
- Set `_initialized: true` after completing the wizard
- Print a summary at the end showing what was saved
