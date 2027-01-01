# Nather Portfolio

A Vite + React portfolio with editable content in JavaScript modules. The six supplied MP4 files are served from `public/videos/` and referenced by `src/config/siteConfig.js`.

## Download and extract
1. Download `nather-portfolio-vercel.zip` from the deliverable link.
2. Extract it to a local folder and open that folder in a terminal.
3. Run `npm install`, then `npm run dev` to preview locally.

## Push to GitHub
1. Create an empty repository on GitHub.
2. In the project folder, run `git init`, `git add .`, and `git commit -m "Add Nather portfolio"`.
3. Add the GitHub repository as `origin`, then run `git branch -M main` and `git push -u origin main`.

## Edit social links
Open `src/config/siteConfig.js` and update `SOCIAL_LINKS.xUrl`, `SOCIAL_LINKS.instagramUrl`, and `SOCIAL_LINKS.contactEmail`. The footer and inquiry link read these values.

## Import and deploy on Vercel
1. In Vercel, choose **Add New → Project** and import the GitHub repository.
2. Keep the detected Vite settings: build command `npm run build`, output directory `dist`.
3. Deploy. `vercel.json` handles SPA routing and caching for `/videos/*`.

## Video mapping
The input archive contained every expected asset. Files were copied with their original names:

| Input file | Portfolio entry | Category |
| --- | --- | --- |
| `nather-vid-1.mp4` | Nather-vid-1 | personal |
| `nather-vid-2.mp4` | Nather-vid-2 | personal |
| `nather-vid-3.mp4` | Nather-vid-3 | personal |
| `nather-vid-4.mp4` | Nather-vid-4 | personal |
| `nather-vid-5.mp4` | Nather-vid-5 | directed |
| `nather-vid-6.mp4` | Nather-vid-6 | directed |

The lightbox includes a local video file picker as a fallback.
