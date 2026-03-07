# Deploying Your Water Quality Dashboard

You have transformed your project into a production-ready web application! Here is how to put it online for free.

## Prerequisite: Build the Project
We have already run this for you, but if you make changes, run:
```bash
npm run build
```
This creates a `dist` folder containing your optimized website.

---

## Option 1: Netlify Drop (Easiest & Fastest)
1.  Go to [app.netlify.com/drop](https://app.netlify.com/drop).
2.  Locate the `dist` folder in your project directory:
    `C:\Users\Cris\.gemini\antigravity\scratch\dist`
3.  **Drag and drop** the entire `dist` folder onto the Netlify page.
4.  **Done!** Netlify will give you a live URL (e.g., `https://random-name.netlify.app`) instantly.

## Option 2: Vercel (Professional)
1.  Create a free account at [vercel.com](https://vercel.com).
2.  Install Vercel CLI (optional) or use the dashboard.
3.  **Best way**: Push your code to GitHub (see below), then import the repository in Vercel. It will automatically detect 'Vite' and deploy it.

## Option 3: GitHub Pages
1.  Initialize a git repository if you haven't:
    ```bash
    git init
    git add .
    git commit -m "Initial commit"
    ```
2.  Create a repository on GitHub and push your code.
3.  In your project, update `vite.config.js` to set the base URL to your repo name:
    ```js
    export default defineConfig({
      base: '/your-repo-name/',
      plugins: [react()],
    })
    ```
4.  Re-build: `npm run build`
5.  Push the `dist` folder to a `gh-pages` branch or configure GitHub Pages settings to serve from your main branch.

---

**Recommendation**: Use **Option 1** right now to see it online in seconds!
