# S & S Software website

Responsive company website with a charcoal and coral palette, light editorial sections, entrance animations, conversational demo, accessible service tabs, and FAQ disclosures.

## Preview locally

```sh
python3 -m http.server 4173 --directory dist
```

Open http://localhost:4173.

## Hosting

The website is buildless HTML, CSS, and JavaScript in `dist/`. No environment variables are required. Contact actions open the visitor’s email or phone application; the conversation interface is an illustrative local demo.

For Vercel, import this repository and use the included `vercel.json`. No build command or install step is required. The output directory is `dist`.
