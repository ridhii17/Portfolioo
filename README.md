# Ridhi Puri - Portfolio

A responsive personal portfolio built with React, Vite, Tailwind CSS, Framer Motion, and Lucide icons. Personal details, project cards, and skills are stored separately in `src/data/` so they are straightforward to update.

## Run locally

Install Node.js 20.19+ or 22.12+, then run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To build and preview the production site:

```bash
npm run build
npm run preview
```

## Update your profile

- **Profile photo:** Copy a square JPG or WebP image to `public/profile.jpg`, then set `"photo": "/profile.jpg"` in `src/data/profile.json`. Leave it blank to use the abstract sphere artwork.
- **Projects:** Edit `src/data/projects.json`. Add the real repository URL, a verified description, tags, and a `demo` URL only when there is a live demo.
- **Project previews:** AI Image Generator and 3D Cube Game use captures from their repositories in `public/projects/`. To replace them, overwrite those images or update `previewImage` and `previewAlt` in `src/data/projects.json`. To-Do List and Personal Portfolio use clearly labeled CSS visual studies until real screenshots are available.
- **Skills:** Edit `src/data/skills.json`. Use the existing categories `Programming`, `Frontend`, `Backend`, and `Tools`.
- **Profile and links:** Edit `src/data/profile.json` to change the bio, email, education details, GitHub, or LinkedIn URLs. The coding profile card reads public GitHub details from the GitHub API when it is reachable; unavailable stats stay blank.
- **GitHub repositories:** The coding section reads live language and star data for the four featured repositories from GitHub's public API. The displayed projects and descriptions remain editable in `src/data/projects.json`.
- **Coursework, interests, and sections:** Update the content in `src/App.jsx` and `src/data/portfolio.js`.

## Résumé

`public/Ridhi-Puri-Resume.pdf` is the downloadable résumé. It is generated from the profile, skills, and project data files. After editing those files, run:

```bash
npm run generate:resume
```

The PDF includes only the information currently supplied. Add the actual CGPA in `src/data/profile.json` when ready, then regenerate it. There is no phone number, location, experience, or achievement invented in the résumé.

To use your own finalized résumé instead, replace `public/Ridhi-Puri-Resume.pdf` with your PDF using that filename. The download buttons already point to it. If you later run the generator, it will recreate the generated version from the data files.

## Contact form

Without configuration, the form opens a prepared email in the visitor's mail app. The page says to press Send there; it does not claim the message was delivered.

To submit directly through Formspree, create a form and copy its endpoint into a local `.env.local` file:

```dotenv
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id
```

Restart Vite after changing environment variables. The form reports success only when the endpoint returns a successful response. Configure the same environment variable in Vercel project settings before deploying if you want hosted form submission.

## Deploy with Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, import the repository and keep the detected Vite settings (`npm run build`, output folder `dist`).
3. Add `VITE_FORMSPREE_ENDPOINT` in the project's Environment Variables if using Formspree.
4. Deploy. Vercel builds the site on each push to the connected branch.

## Add a custom domain

Register a domain with a registrar, then open **Project Settings → Domains** in Vercel and add the domain. Follow the DNS records Vercel shows at your registrar. Once DNS verification completes, Vercel provisions HTTPS for the domain. You can use both the apex domain and `www` and set one to redirect to the other.

## Project notes

- No LeetCode, HackerRank, certificates, awards, internships, completed coursework, or CGPA were supplied, so those areas use editable placeholders.
- The To-Do List repository documents HTML, CSS, and JavaScript. The AI Image Generator documents HTML, CSS, and JavaScript. The 3D Cube Game documents Three.js with JavaScript, HTML, and CSS. The personal portfolio repository documents HTML, CSS, and JavaScript.
- The hero uses an abstract sphere unless a real profile photo is supplied in `src/data/profile.json`.
- The To-Do List and Personal Portfolio previews remain clearly labeled as visual studies because their repositories do not currently expose screenshots.
