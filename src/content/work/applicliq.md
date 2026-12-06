---
title: AppliCliq
summary: A job-tracker browser extension I built while job hunting. Everything stays on your device, with no server and no account.
type: open-source
status: completed
role: Solo developer
year: "2026"
categories: [web, ai-automation]
stack: [TypeScript, Svelte, Web Crypto, Google OAuth]
highlights:
  - One-click save from any job posting
  - Encrypted Google Drive sync (AES-256-GCM)
  - Gmail status detection without the Gmail API
# cover: ../../assets/work/applicliq/cover.webp  (a screenshot of just the popup)
frame: extension
live: https://applicliq.pages.dev
# repo: https://github.com/...
featured: true
order: 2
draft: false
---

## Overview

I built AppliCliq to solve my own problem: as a frustrated jobless engineer, I wanted job tracking and updates to take as little manual work as possible.

## The problem

TODO: what tracking applications was like before (spreadsheets, forgetting follow-ups, ghosting).

## What I built

Save a job from any posting in one click (Alt+Shift+S), with title, company, location and salary filled in · track each application from saved to offer in a list, kanban board or stats · follow-up and interview reminders, with quiet applications marked ghosted after three weeks · resume match against about 1,000 skills, on your device · optional autofill for Greenhouse, Lever, Ashby, Google Forms and Microsoft Forms, with a preview and Undo · import from LinkedIn or any CSV · works offline, export any time.

## Hard parts

### Local-first, with encrypted sync
Data lives in the browser. Optional sync encrypts it with a passphrase on your device (AES-256-GCM, Web Crypto only) before it reaches a hidden app folder in your own Google Drive, with a recovery code. TODO: what was tricky.

### Reading Gmail without the Gmail API
When you open a rejection or interview email, a banner offers to update the matching job. Only the email you open is read, in the page, and nothing changes until you click. TODO: how you matched emails to jobs.

### One job, two sites
The same job saved from two sites is spotted and merged. TODO: how duplicates are detected.

## Results

TODO: Firefox Add-ons users, ratings, anything real.

## What I'd do next

TODO
