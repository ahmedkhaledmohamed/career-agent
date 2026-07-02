#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

const HOME = process.env.HOME || process.env.USERPROFILE;
const SKILLS_DIR = path.join(HOME, ".claude", "skills", "career-agent");
const DATA_DIR = path.join(HOME, ".career-agent");
const SOURCE_SKILLS = path.join(__dirname, "skills");
const SOURCE_TEMPLATES = path.join(__dirname, "templates");
const SOURCE_LIB = path.join(__dirname, "lib");

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

console.log("\n  career-agent — AI Career Agent for Claude Code\n");

// 1. Copy skills
console.log("  Installing skills...");
copyDir(SOURCE_SKILLS, SKILLS_DIR);

// 2. Copy templates and lib to data dir
console.log("  Installing templates...");
fs.mkdirSync(path.join(DATA_DIR, "templates"), { recursive: true });
copyDir(SOURCE_TEMPLATES, path.join(DATA_DIR, "templates"));

console.log("  Installing utilities...");
fs.mkdirSync(path.join(DATA_DIR, "lib"), { recursive: true });
copyDir(SOURCE_LIB, path.join(DATA_DIR, "lib"));

// 3. Initialize data directories
for (const dir of ["case-studies", "resumes", "jobs"]) {
  fs.mkdirSync(path.join(DATA_DIR, dir), { recursive: true });
}

// 4. Initialize profile if it doesn't exist
const profilePath = path.join(DATA_DIR, "profile.json");
if (!fs.existsSync(profilePath)) {
  fs.writeFileSync(profilePath, JSON.stringify({ _initialized: false }, null, 2));
  console.log("  Created empty profile at ~/.career-agent/profile.json");
}

// 5. Initialize answers bank
const answersPath = path.join(DATA_DIR, "answers.json");
if (!fs.existsSync(answersPath)) {
  fs.writeFileSync(answersPath, JSON.stringify({}, null, 2));
}

console.log(`
  Installed successfully!

  Skills installed to: ${SKILLS_DIR}
  Data directory: ${DATA_DIR}

  Available commands (in Claude Code):
    /career-profile    Build or update your career profile
    /career-resume     Generate a resume (PM or EM variant)
    /career-import     Import from resume text, PDF, or URL
    /career-jobs       Search jobs from ATS boards
    /career-match      Score a job against your profile
    /career-apply      Prepare application for a job
    /career-fit        Generate fit narrative for a job
    /career-case-study Create a structured case study
    /career-audit      Recruiter-perspective resume audit
    /career-digest     Set up daily job digest email

  Get started:
    /career-profile
`);
