# Article Site

A minimal static site (built with [Jekyll](https://jekyllrb.com/)) for publishing your articles. No login, no database — you write Markdown files, and the site builds itself.

## Structure

```
_config.yml          Site title, description, and settings
_layouts/
  default.html        Overall page wrapper (header/footer)
  post.html           Template used for every article page
index.html            Homepage — lists all articles automatically
_posts/                One Markdown file per article (this is where you add new ones)
assets/css/style.css   All styling
```

## 1. Customize the site title

Open `_config.yml` and change:

```yaml
title: "Your Site Title"
description: "Articles on Telangana history, culture, and poetry."
```

## 2. Adding a new article

Create a new file in `_posts/` named:

```
YYYY-MM-DD-a-short-slug.md
```

The date in the filename controls sort order; the slug becomes the URL. For example, `_posts/2026-08-01-my-new-article.md`:

```markdown
---
layout: post
title: "My New Article"
date: 2026-08-01
---

Write your article body here, as plain paragraphs separated by blank lines.
```

Save the file, commit, and push — the homepage updates automatically since it lists every file in `_posts/`, newest first. No other file needs to change.

## 3. Preview locally (optional)

You don't need this to deploy — both GitHub Pages and Netlify build the site for you. But if you want to preview changes before pushing, install Ruby (https://www.ruby-lang.org/en/documentation/installation/), then from this folder:

```
bundle install
bundle exec jekyll serve
```

Visit `http://localhost:4000`.

## 4. Deploy for free — GitHub Pages

1. Create a new **empty** repository on GitHub (no README/gitignore/license — this folder already has them).
2. From this folder, push it:
   ```
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git branch -M main
   git push -u origin main
   ```
3. On GitHub, go to the repo's **Settings → Pages**.
4. Under "Build and deployment", set **Source** to **GitHub Actions** (recommended — it will auto-detect Jekyll and offer a "Jekyll" workflow), or set it to **Deploy from a branch** → `main` → `/ (root)`.
5. Wait a minute or two; GitHub will show your live URL, e.g. `https://<your-username>.github.io/<repo-name>/`.
6. Update `_config.yml`:
   ```yaml
   url: "https://<your-username>.github.io"
   baseurl: "/<repo-name>"
   ```
   Commit and push again so internal links resolve correctly.

## 5. Deploy for free — Netlify (alternative)

1. Push this folder to a GitHub repo (steps 1–2 above).
2. On [netlify.com](https://netlify.com), click **Add new site → Import an existing project**, and pick the repo.
3. Netlify will detect `netlify.toml` in this folder, which already sets:
   - Build command: `bundle exec jekyll build`
   - Publish directory: `_site`
4. Click **Deploy**. Netlify gives you a URL like `https://random-name.netlify.app`.
5. Update `_config.yml`'s `url` to that Netlify URL (leave `baseurl` blank for Netlify) and push again.

## 6. Connect a custom domain (later)

**On Netlify:**
1. Buy a domain from any registrar (Namecheap, Google Domains, etc.).
2. In Netlify: **Site configuration → Domain management → Add a domain**, enter your domain.
3. Netlify shows DNS records to add at your registrar — usually just an `A` record (or `ALIAS`/`ANAME`) pointing to Netlify's load balancer, plus a `CNAME` for `www`. Netlify auto-provisions free HTTPS once DNS resolves.

**On GitHub Pages:**
1. Buy a domain.
2. Add a file named `CNAME` (no extension) to the root of this repo containing just your domain, e.g. `articles.example.com`.
3. In repo **Settings → Pages → Custom domain**, enter the same domain and save.
4. At your registrar, add the DNS records GitHub's docs specify: a `CNAME` record pointing `www` (or your subdomain) at `<your-username>.github.io`, or the four `A` records GitHub publishes for apex domains (see https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site).
5. Check "Enforce HTTPS" once the certificate is issued (can take up to 24 hours).
6. Update `_config.yml`'s `url` to `https://articles.example.com` and `baseurl` to `""`.

Come back and ask for help with either of these when you're ready — I can walk through the exact DNS records once you've picked a domain and registrar.
