# Mohammed Danial Shaikh: Portfolio

A static portfolio site (plain HTML, CSS and vanilla JavaScript). No build step, no backend, hosted free on GitHub Pages.

## Files

```
index.html                     page structure + SEO / Open Graph tags
assets/js/data.js              ALL the text on the site: edit this to change content
assets/js/main.js              renders data.js and adds the interactions
assets/css/style.css           design (colours, fonts, layout, light/dark mode)
assets/favicon.svg             "DS" favicon
assets/apple-touch-icon.png    icon for phones
assets/og-image.png            preview image for LinkedIn / Slack / X links
assets/Danial_Shaikh_Resume.pdf   ← add this yourself (your Wellfound resume)
assets/profile.jpg                ← optional photo
.nojekyll                      tells GitHub Pages to serve files as-is
```

## Before you publish: fill in the placeholders

Open `assets/js/data.js`. Any value that starts with `[[` is a placeholder and is **hidden** on the site until you replace it:

| What | Where in data.js |
| --- | --- |
| GitHub profile URL | `identity.github` |
| Kaggle profile URL (optional) | `identity.kaggle` |
| Profile photo (optional) | `identity.photo` → e.g. `"assets/profile.jpg"` |
| Project links | each project's `links` in `projects` |

Optional switches in the same file:

* `showPhone: false`: set to `true` to show your phone number in Contact
* `showGPA: true`: set to `false` to hide GPA / CGPI
* `showInProgressCerts: true`: CompTIA Network+ / MD-102
* Blitzjobs internship: `show: false` in `experience`; set to `true` to include it
* Third paper: change `"In preparation"` to `"Submitted"` once it's submitted

Then copy your resume into `assets/` with the exact name `Danial_Shaikh_Resume.pdf`.

To check for missing links, open the site, press **F12 → Console**, and look for the `[portfolio]` message listing every placeholder that is still hidden.

## Preview locally

Double-click `index.html`. It opens in your browser and works without a server.

## Deploy to GitHub Pages (free)

Your site will live at `https://YOUR-USERNAME.github.io`.

1. **Create the repository.** On GitHub, click **New repository**. Name it exactly `YOUR-USERNAME.github.io` (your username, lowercase). Make it **Public**. Don't add a README. Click **Create repository**.
2. **Update the social preview URL.** In `index.html`, replace the three `YOUR-USERNAME` spots (og:url, og:image, twitter:image) with your username.
3. **Push the files.** In PowerShell, inside this folder:
   ```powershell
   git init
   git add .
   git commit -m "Portfolio site"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-USERNAME.github.io.git
   git push -u origin main
   ```
   If you'd rather not use the terminal: on the new repo page click **uploading an existing file**, then drag in `index.html`, `README.md`, `.nojekyll` and the whole `assets` folder, and click **Commit changes**.
4. **Turn on Pages.** In the repo, go to **Settings → Pages**. Under **Build and deployment**, set Source to **Deploy from a branch**, Branch to **main** and folder to **/ (root)**, then **Save**.
5. **Wait 1–2 minutes**, then open `https://YOUR-USERNAME.github.io`. The **Actions** tab shows deploy progress.

### Updating later

Edit `assets/js/data.js` (or anything else), then:

```powershell
git add .
git commit -m "Update content"
git push
```

GitHub redeploys automatically in about a minute. Before you push, bump the `?v=2` numbers at the bottom of `index.html` (and on the style.css link at the top), e.g. to `?v=3`. Otherwise returning visitors' browsers may keep showing the old version.

### Using a different repo name

If you name the repo something else (e.g. `portfolio`), the site will be at `https://YOUR-USERNAME.github.io/portfolio/`. All paths in this site are relative, so it works there without changes. Only update the og:url / og:image URLs to match.
