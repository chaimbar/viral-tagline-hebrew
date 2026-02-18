# CLAUDE.md

## Project Overview

**Viral Tagline Generator (Hebrew)** — מחולל הסלוגנים הוויראלי

A zero-dependency, client-side Hebrew-language tagline generator. Users enter their name and receive a randomised, personalised inspirational tagline they can copy and share. The project is intentionally minimal: no build tools, no frameworks, no back-end.

---

## Repository Structure

```
viral-tagline-hebrew/
├── index.html              # Single HTML page (entry point)
├── script.js               # All application logic (122 lines)
├── style.css               # All styles (150 lines)
└── promo_video_hebrew.mp4  # Promotional video asset (not embedded in the app)
```

No configuration files, no dependency manifests, no CI/CD setup.

---

## Tech Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Markup     | HTML5                             |
| Styles     | CSS3 (Flexbox, gradients, transitions) |
| Logic      | Vanilla JavaScript (ES2017+)      |
| Build tool | None — open `index.html` directly |
| Runtime    | Any modern browser                |

---

## How the App Works

### Entry Point

`index.html` is the complete application shell. It loads `style.css` in `<head>` and `script.js` at the end of `<body>`.

### Tagline Generation (`script.js`)

Taglines are assembled from three curated Hebrew word lists:

| Constant     | Size | Purpose                                        |
|--------------|------|------------------------------------------------|
| `ADJECTIVES` | 18   | Descriptive adjectives (e.g., "חזוני", "אמיץ")|
| `ROLES`      | 16   | Professional/creative roles (e.g., "חלוץ")    |
| `PHRASES`    | 12   | Inspirational phrases (e.g., "שממציא מחדש את המחר") |

**Tagline format:**
```
{name}, ה{adjective} ה{role} {phrase}.
```
Example: `דוד, הבלתי ניתן לעצירה החלוץ שממציא מחדש את המחר.`

**Core functions:**
- `randomItem(arr)` — returns a uniformly random element from an array.
- `generateTagline(name)` — trims the name, picks one item from each array, assembles and returns the tagline string.

### UI Flow

1. User types a name into `#name-input`.
2. Clicks `#generate-btn` → validates input (alerts if empty), calls `generateTagline`, renders the result in `#tagline-card`, and shows `#result-section` and `#copy-btn`.
3. Clicks `#copy-btn` → writes the tagline to the clipboard via `navigator.clipboard.writeText`. Button label changes to "הועתק!" for 2 s then resets.

### DOM IDs (key references)

| ID               | Element               | Role                        |
|------------------|-----------------------|-----------------------------|
| `name-input`     | `<input type="text">` | Name entry field            |
| `generate-btn`   | `<button>`            | Triggers tagline generation |
| `result-section` | `<section>`           | Container for output (toggled `.hidden`) |
| `tagline-card`   | `<div>`               | Displays the generated tagline |
| `copy-btn`       | `<button>`            | Copies tagline to clipboard |

---

## Internationalisation / RTL

- `<html lang="he" dir="rtl">` — the entire document is declared as Hebrew, right-to-left.
- `body { direction: rtl; }` reinforces RTL layout in CSS.
- Font stack starts with `'DejaVu Sans'` for Hebrew glyph support, then falls back to system fonts.
- All user-facing strings in both HTML and JavaScript are in Hebrew.
- **Do not change the language or direction** without updating both the `dir`/`lang` attributes in HTML and `direction` in CSS simultaneously.

---

## Styling Conventions (`style.css`)

- **Reset:** universal `* { margin: 0; padding: 0; box-sizing: border-box; }`.
- **Layout:** single centred card (`.container`, max-width 640 px) using Flexbox on `body`.
- **Colour palette:**
  - Primary purple: `#7b5eff` (buttons, card gradient start)
  - Light purple: `#a88bfd` (card gradient end)
  - Page background gradient: `#f0f4ff` → `#faf8ff`
  - Dark button (copy): `#1f2937`
- **Utility class:** `.hidden { display: none; }` — toggled at runtime by JS.
- **Accessibility:** `.visually-hidden` hides the `<label>` visually while keeping it available to screen readers.
- Transitions are `0.2–0.3 s ease-in-out` on interactive elements.

---

## Development Workflow

### Running Locally

No installation or build step required:

```bash
# Option 1 — open directly in a browser
open index.html          # macOS
xdg-open index.html      # Linux
start index.html         # Windows

# Option 2 — serve over HTTP (avoids Clipboard API restrictions on file:// in some browsers)
npx serve .              # requires Node.js
python3 -m http.server   # built-in alternative
```

### Editing Word Lists

All tagline content lives in the three `const` arrays at the top of `script.js` (lines 12–65). To add or change words, edit those arrays directly. No rebuild is needed.

### Extending the Tagline Format

The format string is on `script.js:86`:
```js
return `${formattedName}, ה${adjective} ה${role} ${phrase}.`;
```
Adjust this template if the sentence structure needs to change. Remember that Hebrew grammar rules (definite article "ה", construct state, gendered forms) apply.

---

## Testing

There are no automated tests in this project. Manual browser testing is the current QA approach:

1. Open `index.html` in a browser.
2. Enter a name and click "צור/י סלוגן" — verify a tagline appears.
3. Click "העתק/י ללוח" — verify clipboard text matches the card text.
4. Submit an empty name — verify the Hebrew alert fires.

If tests are ever added, a lightweight framework such as Vitest (for JS unit tests) or Playwright (for end-to-end) would be appropriate given the zero-dependency philosophy.

---

## Deployment

The site is a static bundle — any static hosting works:

- **GitHub Pages:** push to the `gh-pages` branch (or enable Pages on `main`/`master`).
- **Netlify / Vercel:** drag-and-drop the repository folder or connect the repo.
- **Any web server:** copy the three files (`index.html`, `script.js`, `style.css`) to the document root.

The `promo_video_hebrew.mp4` file is not referenced by the application HTML and does not need to be deployed unless separately needed.

---

## Key Conventions for AI Assistants

1. **No build step** — never introduce a build pipeline, bundler, or package manager unless explicitly requested.
2. **No external dependencies** — the zero-dependency constraint is intentional. Implement features with native browser APIs.
3. **Hebrew strings** — all user-visible text must remain in Hebrew. Keep RTL layout intact.
4. **Tagline arrays** (`ADJECTIVES`, `ROLES`, `PHRASES`) are the primary content surface. Additions should be culturally appropriate, positive, and grammatically correct in Hebrew.
5. **Minimal footprint** — the entire app is ~300 lines across three files. Prefer editing existing files over creating new ones.
6. **No data persistence** — the app explicitly collects no data. Do not add analytics, cookies, local storage, or any form of tracking.
7. **Accessibility** — maintain the `.visually-hidden` label and semantic HTML structure (landmarks, headings) when making changes.
8. **CSS class toggling** — visibility is controlled by adding/removing the `.hidden` class; do not use inline `style` attributes for show/hide logic.
9. **Branch naming** — feature branches follow the pattern `claude/<description>-<session-id>`.
