# Article Site

A public, static website for archiving and sharing articles from a Telugu author, Gannamaraju Girija Manohara Babu.

## About this project

I built this as a beginner project to learn how real websites actually get made and deployed — from writing content, to version control with Git, to hosting a live site for free. It's a hands-on way to understand the full pipeline: local files → GitHub → a live public URL.

## What it does

- Displays a homepage listing all articles
- Each article gets its own page, written in simple Markdown
- No login, no database — I'm the only editor, and the site is public and read-only for visitors

## Built with

- **Jekyll** — static site generator that turns Markdown files into web pages
- **GitHub Pages** — free hosting, auto-deploys whenever changes are pushed to `main`
- **Claude Code** — used throughout to build, debug, and maintain the site

## A problem I ran into (and fixed)

After deploying, article links returned 404 errors. The cause: GitHub Pages project sites (hosted under a `/repo-name/` subpath) need `baseurl` explicitly set in `_config.yml`, otherwise internal links resolve to the domain root instead of the actual site path. Fixing that config value solved it.

## Lessons learned

Also picked up some Git fundamentals while resolving an "unrelated histories" conflict between GitHub's auto-created initial commit and my local project history — needed a manual merge before the first push would go through.

## Live site

https://manasagannamaraju.github.io/Gannamaraju/

## Other demos in this repo

- [Wait Times](./wait-times/README.md) — live: https://manasagannamaraju.github.io/Gannamaraju/wait-times/
- [Bus Tracker](./bus-tracker/README.md) — live: https://manasagannamaraju.github.io/Gannamaraju/bus-tracker/
