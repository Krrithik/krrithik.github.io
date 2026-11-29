# Krrithik's portfolio

A student developer portfolio built with plain HTML, CSS, and JavaScript. The existing Oxygen / Oxygen Mono fonts and dark aqua-and-magenta palette are preserved.

## Run locally

Open `index.html` in your browser. No installation or build step is required. Google Fonts load when online; system sans-serif and monospace fonts work offline.

- `index.html`: content, sections, and links.
- `style.css`: layout, colors, typography, and responsive styles.
- `script.js`: mobile navigation and an accessible image-preview dialog. Without JavaScript, navigation stays visible and image links open their original files.

## Update your content

The portfolio is populated from the supplied resume and LinkedIn screenshots. Edit the text in `index.html` to keep projects, skills, education, experience, and contact details current. Project cards show the supplied Beats and Battlefields infographic and animated Chatterbox and Scene It GIF demos, stored locally in `assets/images/`. They link to source code; live website demos are omitted because no demo URLs were supplied.

The LLNL research poster and Plot-A-Thon certificate are also stored in `assets/images/`. All five previews share a borderless image modal with a translucent, blurred backdrop. Click outside the image or press Escape to close it. Keyboard users can Tab to the close control or the original-image link; these controls become visible on keyboard focus. Focus returns to the preview after dismissal. Without JavaScript, preview links open the original media files. Check all previews with a mouse and keyboard after updates.

The internship uses the LinkedIn title (Data Science Intern) and dates (July–August 2026), with technical responsibilities and the July 2026 Data Science Challenge context from the resume. The About section retains the shift from full-stack development toward software and AI engineering.

The linked resume is stored at `assets/Resume_KrrithikEzhilarasan.pdf`. Replace that file when updating the resume. It is an unchanged copy of the supplied PDF, including its contact details. The standalone contact section displays email and professional profiles.

### Student portfolio checklist

- [ ] **Introduction:** name, target role, a short professional summary, and internship interests.
- [ ] **Projects:** two or three strong examples from personal work or coursework. Explain the problem, intended users, your individual contribution, a technical decision, and the result or learning. Include languages and tools, a useful screenshot with descriptive `alt` text, source code, and a live demo when available. For team projects, distinguish your contribution.
- [ ] **Skills:** group languages, frameworks and libraries, databases, and development tools. List skills you can discuss and demonstrate; avoid arbitrary percentage ratings.
- [ ] **Education:** institution, degree and major, expected graduation, and relevant courses. GPA and honors are optional. Check the university's display name and link.
- [ ] **About:** explain what interests you in computer science, what you enjoy building, and what you are learning next.
- [ ] **Experience, when available:** add internships, research, volunteering, hackathons, or club contributions with concrete responsibilities and outcomes. Add a section only when you have content for it.
- [ ] **Contact:** professional email, GitHub, and LinkedIn. Replace plain placeholders with real links, for example `<a href="mailto:you@example.com">you@example.com</a>`. Do not publish example addresses.
- [ ] **Resume:** add a current PDF to the repository and replace its placeholder with a link such as `<a href="resume.pdf">View resume (PDF)</a>`. Keep claims and dates consistent with the site.
- [ ] **Before sharing:** remove all bracketed placeholders and construction notes, proofread, verify every link, review repository READMEs, and ensure all claims are accurate. Never include credentials or private information.

## Review your changes

Open the page at desktop and narrow mobile widths. Check that text remains readable, cards stack, and nothing overflows horizontally. Use Tab and Enter to follow links and operate the mobile menu; Escape closes it and returns focus to the menu button. Test a resize with the menu open. Disable JavaScript and confirm that navigation remains visible. Check the page offline for usable fallback fonts and styling.

There are no dependencies, framework, backend, form submissions, analytics, or build tools. Deployment is separate; this change does not publish the site or modify its domain configuration.
