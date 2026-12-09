# Offline Student Portfolio Template

A ready-to-edit personal portfolio built with **HTML, CSS, and vanilla JavaScript only**.

## Start using it

1. Extract the ZIP.
2. Open `index.html` in Chrome, Edge, Firefox, or another modern browser.
3. Open `data/data.js` in a text editor.
4. Replace the sample information with your own details.
5. Save `data.js` and refresh the portfolio page.

That's it. No internet connection, GitHub, hosting, local server, installation, permissions, or upload buttons are required.

## Where to edit your information

All student content is stored in one file: `data/data.js`.

- `profile`: name, headline, introduction, location, focus, email
- `skills`: skill categories and skill lists
- `projects`: project title, category, description, technologies, optional link
- `experience`: education, internship, work, or activity timeline
- `socials`: social profile labels and URLs

Example:

```js
profile: {
  name: "Asha Kumar",
  headline: "CSE Student | Web Developer",
  summary: "I build useful web projects and enjoy learning new technologies.",
  location: "Chennai, India",
  focus: "Web Development · Java · UI Design",
  about: "Write your introduction here.",
  email: "asha@example.com"
}
```

Keep the object property names and the surrounding JavaScript syntax intact. Use double quotes around text. For lists such as skills or technologies, use arrays:

```js
items: ["HTML", "CSS", "JavaScript"]
```

For a project without a public URL, leave `link: ""`.

## Folder structure

```text
portfolio/
├── index.html
├── README.md
├── assets/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── main.js
└── data/
    └── data.js
```

## Features

- Responsive layout for desktop, tablet, and mobile
- About, skills, projects, experience, and contact sections
- Mobile navigation
- Automatic current year
- Data and design kept separate
- Works directly from `file://`

## Customize the design

Edit `assets/css/style.css` for colors, typography, spacing, and layout. Edit `assets/js/main.js` only if you want to change website behavior. Most students only need to edit `data/data.js`.
"# PORTFOLIO" 
