# BrightSmile Dental (CDN Preview)

This project is a static Tailwind-based landing page for BrightSmile Dental Clinic. To keep previewing simple and avoid a local Tailwind build, the site uses the Tailwind CDN (no `output.css` required).

How to preview

- Open `index.html` directly in your browser (quick, but some features behave better under a server).

- Start a simple HTTP server (recommended):

PowerShell (recommended):

```powershell
# Using Python (if installed)
python -m http.server 3000

# Or using http-server via npx
npx http-server -c-1 . -p 3000
```

Then open: http://localhost:3000

Notes

- The project was simplified to use the Tailwind CDN. If you later want to rebuild using the local Tailwind CLI, re-add `input.css`, `tailwind.config.js`, and `postcss.config.js`, and run `npm install`.
- If you prefer, I can revert to a local build setup and try to fix the Tailwind watcher on your machine.
