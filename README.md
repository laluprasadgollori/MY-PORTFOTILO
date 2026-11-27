# Gollori Laluprasad — Developer Portfolio

A single-page portfolio built with Vite, React, Tailwind CSS v4, and `react-icons`.

## Replace the assets

Put files in `public/assets/`. Vite serves files in `public` from the site root, so keep these paths and names aligned with `src/config.js`:

| Portfolio item | File to replace |
| --- | --- |
| Profile photo | `public/assets/profile.jpg` |
| Signature | `public/assets/signature.png` |
| Resume | `public/assets/Gollori_Laluprasad_Resume.pdf` |
| JavaScript certificate image | `public/assets/certificates/javascript-fynity.jpg` |
| JavaScript certificate PDF | `public/assets/certificates/javascript-fynity.pdf` |
| Aarohan certificate image | `public/assets/certificates/aarohan-ai-fellowship.jpg` |
| Aarohan certificate PDF | `public/assets/certificates/aarohan-ai-fellowship.pdf` |

Use your own images and documents, and keep the filenames or update the matching paths in `CONFIG.assets` or `CONFIG.certificates`. The profile, signature, and certificate images have visual fallbacks if their files are missing. The resume preview displays a message if the PDF is unavailable; add the PDF for the download and open actions to work.

## Edit portfolio content

Edit the single `CONFIG` object in `src/config.js`:

- Update profile details and external links in `profile` and `links`.
- Change file paths in `assets` and certificate entries in `certificates`.
- Add or edit entries in the `skills`, `projects`, `experience`, `education`, and `achievements` arrays.
- Update the CareerEzi counts in `codingPractice`.
- To enable form submissions, set the exported `FORM_ENDPOINT` constant to your Formspree form endpoint. When it is empty, the contact form validates and shows a simulated success message without sending data.

## Run locally

Use Node.js 20.19+ or 22.12+.

```sh
npm install
npm run dev
```

Vite prints a local URL (usually `http://localhost:5173`). To create and preview a production build:

```sh
npm run build
npm run preview
```

## Deploy on Vercel (free plan)

1. Push this project to a GitHub, GitLab, or Bitbucket repository.
2. Sign in to [Vercel](https://vercel.com/) and choose **Add New → Project**.
3. Import the portfolio repository. Set the project root to the directory containing `package.json`.
4. Choose **Vite** as the framework preset (or enter the settings manually):
   - Build command: `npm run build`
   - Output directory: `dist`
   - Install command: `npm install`
5. Select **Deploy**. After deployment, open the generated URL and confirm the page and assets load.
6. To publish changes later, push commits to the connected repository; Vercel will build and deploy them automatically.

## Deploy on Netlify (free plan)

1. Push this project to a GitHub, GitLab, or Bitbucket repository.
2. Sign in to [Netlify](https://www.netlify.com/) and choose **Add new site → Import an existing project**.
3. Connect the Git provider and select the portfolio repository and branch.
4. Set the base directory to the project root (the directory containing `package.json`), then configure:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Choose **Deploy site**. Once the deploy finishes, open the site URL and verify the page and assets.
6. Push future changes to the connected branch to trigger new deployments automatically.

## Project structure

```text
.
├── public/
│   ├── assets/
│   │   ├── certificates/
│   │   └── (profile, signature, resume files)
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Achievements.jsx
│   │   ├── BackToTop.jsx
│   │   ├── Certificates.jsx
│   │   ├── CodingPractice.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Experience.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── Projects.jsx
│   │   ├── Resume.jsx
│   │   ├── Section.jsx
│   │   ├── Skills.jsx
│   │   └── Stats.jsx
│   ├── hooks/
│   │   └── useReveal.js
│   ├── App.jsx
│   ├── config.js
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```
