# Jannatul Naim — Portfolio

Personal portfolio of Jannatul Naim Apu, a CSE undergraduate at United International University (Dhaka, Bangladesh) and undergraduate researcher in **bioinformatics and machine learning**, with hands-on experience in robotics.

🌐 **Live site:** https://jannatul-naim.github.io/MyPortfolio/

## What's inside

A single static page: plain HTML, CSS and JavaScript, with no build step and no frameworks.

```
index.html            page content
assets/css/style.css  "bold pop" theme, light + dark (flat colours, no gradients)
assets/js/script.js   theme toggle, mobile menu, contact form
assets/images/        photo and favicon
assets/cv/            CV: LaTeX source (.tex) and downloadable PDF
```

## Editing

- **Text, projects, skills, education:** edit `index.html`. Each section is marked with a `===== SECTION =====` comment.
- **Colours:** change the variables at the top of `assets/css/style.css` (`--yellow`, `--pink`, `--blue`, `--green`). Dark-theme colours are in the `[data-theme="dark"]` block right below.
- **Photo:** replace `assets/images/my-avatar.png` (square image works best).
- **CV:** edit `assets/cv/Jannatul-Naim-Apu-CV.tex` (e.g. in Overleaf), recompile, and replace `assets/cv/Jannatul-Naim-Apu-CV.pdf` with the new PDF (keep the same file name).

## Contact form

The form uses [Web3Forms](https://web3forms.com) (free):

1. Enter your email on web3forms.com to get an access key.
2. In `index.html`, replace `YOUR_WEB3FORMS_ACCESS_KEY` with that key.

Until a key is set, the form opens the visitor's email app with the message already filled in, so it works either way.

## Hosting (free, GitHub Pages)

Repository **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**. After a minute or two the site is live at the URL above.
