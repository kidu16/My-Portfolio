# Personal Portfolio — Gebrekidan Adane

**IT Graduate & Full-Stack Developer**  
Bahir Dar University, Ethiopia

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [File Structure](#2-file-structure)
3. [Tech Stack](#3-tech-stack)
4. [How to Run Locally](#4-how-to-run-locally)
5. [How It Works — Section by Section](#5-how-it-works--section-by-section)
6. [Contact Form Flow](#6-contact-form-flow)
7. [Database](#7-database)
8. [Customisation Guide](#8-customisation-guide)
9. [Responsive Breakpoints](#9-responsive-breakpoints)
10. [Security](#10-security)

---

## 1. Project Overview

A modern, fully responsive personal portfolio website. Built entirely with vanilla HTML, CSS, and JavaScript — no frameworks. The backend uses PHP to handle contact form submissions and MySQL to store messages.

**Live sections:** Navbar → Hero → About → Skills → Projects → Contact → Footer

---

## 2. File Structure

```
personalPortfolio/
│
├── index.html                    # All HTML — every section of the page
├── style.css                     # All styles — layout, animations, dark mode, responsive
├── main.js                       # All JavaScript — interactivity and form logic
├── contact.php                   # PHP backend — receives form data, saves to DB
├── database.sql                  # MySQL setup — creates database, table, sample data
│
├── photo_2026-07-20_15-29-51.jpg # Profile photo used in the hero section
│

  ├── Gkidan_CV.pdf          # CV file
       # CV file (create this folder and add your PDF)
│
└── README.md                     # This file
```

---

## 3. Tech Stack

| Layer      | Technology                                      |
|------------|-------------------------------------------------|
| Markup     | HTML5 — semantic tags, ARIA roles               |
| Styling    | CSS3 — Custom Properties, Flexbox, Grid         |
| Scripting  | JavaScript ES2020+ — vanilla, no libraries      |
| Icons      | Lucide Icons (CDN) + inline SVG for socials     |
| Fonts      | Inter + Fira Code (Google Fonts)                |
| Backend    | PHP 7.4+                                        |
| Database   | MySQL 5.7+ / MariaDB 10.3+                      |
| Dev server | XAMPP / WAMP / Laragon                          |

---

## 4. How to Run Locally

### Step 1 — Install a local server

Download and install one of:
- [XAMPP](https://www.apachefriends.org/) (recommended for Windows)
- [WAMP](https://www.wampserver.com/)
- [Laragon](https://laragon.org/)

### Step 2 — Place the project in the web root

Copy the `personalPortfolio/` folder into:

| Server  | Web root path              |
|---------|----------------------------|
| XAMPP   | `C:/xampp/htdocs/`         |
| WAMP    | `C:/wamp64/www/`           |
| Laragon | `C:/laragon/www/`          |

### Step 3 — Set up the database

1. Start Apache and MySQL from the XAMPP/WAMP control panel
2. Open your browser and go to `http://localhost/phpmyadmin`
3. Click the **SQL** tab
4. Open `database.sql` in a text editor, copy everything, paste it into phpMyAdmin and click **Go**

This creates:
- Database: `portfolio_db`
- Table: `contact_messages`
- Two sample rows (optional — safe to delete)

Or use the MySQL command line:
```bash
mysql -u root -p < database.sql
```

### Step 4 — Configure the PHP file

Open `contact.php` and update these four lines at the top:

```php
define('DB_HOST', 'localhost');   // usually localhost
define('DB_NAME', 'portfolio_db');
define('DB_USER', 'root');        // your MySQL username
define('DB_PASS', '');            // your MySQL password (blank by default in XAMPP)
```

### Step 5 — Add your CV

Create a `cv/` folder inside `personalPortfolio/` and place your PDF inside it:

```
personalPortfolio/
└── cv/
    └── Gkidan_cv.pdf
```

### Step 6 — Open in browser

```
http://localhost/personalPortfolio/
```

The site is live. The contact form will save messages to the database.

---

## 5. How It Works — Section by Section

### Navbar
- Fixed to the top of the page at all times
- **Transparent** when at the top of the page
- Gains a **frosted-glass background** (blur + shadow) once you scroll down 20px — controlled in `main.js → initNavbar()`
- The active nav link **highlights automatically** as you scroll through each section using `IntersectionObserver`-style scroll tracking
- On screens ≤ 900px the links collapse and a **hamburger button** appears
- Hamburger closes on: button click, outside click, or pressing `Escape`

### Hero Section
- **Profile photo** is an `<img>` inside `.avatar-placeholder` — circular, clipped with `border-radius: 50%` and `overflow: hidden`
- The **avatar ring** pulses using a CSS `@keyframes pulseRing` animation
- **Floating badges** ("Full-Stack Dev", "BDU Graduate") animate up and down with `@keyframes floatBadge`
- **Background blobs** — three absolutely-positioned divs blurred with `filter: blur(80px)`, drifting with `@keyframes floatShape`
- The **hero title typewriter effect** is driven by `main.js → initTypedHero()` — it cycles through four phrases, typing and deleting each one
- **Social link buttons** (GitHub, LinkedIn, Email, Telegram) use inline SVGs so they display instantly without waiting for any icon library

### About Section
- **Initials avatar** — a gradient `<div>` showing `GA` initials (swap for an `<img>` when ready)
- **Dot grid decoration** — pure CSS using `radial-gradient` background-image
- **Stats row** (10+ Projects, 4 Years Study, 5+ Technologies) — static HTML, update the numbers in `index.html`

### Skills Section
- **Progress bars** start at `width: 0` in CSS
- When the section scrolls into view, `main.js → initSkillBars()` uses `IntersectionObserver` to set each bar's width to its `data-width` attribute value — this triggers the CSS transition and animates the fill
- **Skill tags** are plain `<span>` elements with colour classes (`tag-orange`, `tag-blue`, etc.) defined in `style.css`

### Projects Section
- Four cards in a **CSS Grid** layout (`repeat(auto-fill, minmax(280px, 1fr))`) — automatically reflows for any screen width
- Cards 1 & 2 are real projects; cards 3 & 4 are "Coming Soon" placeholders
- Each card has a **gradient + icon placeholder** (`card-img-placeholder`) for the image area
- Hovering a card triggers: lift (`translateY(-6px)`), border highlight, and overlay fade-in
- To **add a real project image**, replace the `.card-img-placeholder` div with:
  ```html
  <img src="images/your-screenshot.jpg" alt="Project name" class="card-img" />
  ```

### Contact Section
- Left side: contact details (email, location, phone)
- Right side: the contact form — see [Contact Form Flow](#6-contact-form-flow) below

### Footer
- Displays copyright year — updated automatically by `main.js → initFooterYear()`
- Social icon links (GitHub, LinkedIn, Telegram, Email) using inline SVGs

### Back-to-Top Button
- Hidden by default (`opacity: 0; visibility: hidden`)
- Fades in when you scroll past 400px — toggled by `main.js → initBackToTop()`
- Clicking it calls `window.scrollTo({ top: 0, behavior: 'smooth' })`

### Dark / Light Mode
- The `<html>` element has `data-theme="light"` or `data-theme="dark"`
- All colours reference CSS custom properties in `:root` (light) and `[data-theme="dark"]` (dark)
- Toggled by `main.js → initTheme()` — preference is saved to `localStorage`
- On first visit, it checks `prefers-color-scheme` to match the OS setting

---

## 6. Contact Form Flow

```
User fills form → JS validates → fetch() POST to contact.php
       ↓                                      ↓
  Show errors                    PHP validates + sanitizes
  (red border,                           ↓
  error text)               Save to MySQL (contact_messages)
                                         ↓
                            Return JSON { success: true/false }
                                         ↓
                          JS shows success/error message banner
```

### Client-side validation (main.js)
Runs on `blur` (field loses focus) and on `input` (while correcting an error):

| Field   | Rules                                                        |
|---------|--------------------------------------------------------------|
| Name    | Required, min 2 chars, max 100, letters/spaces/hyphens only  |
| Email   | Required, must match `x@x.xx` pattern, max 254 chars        |
| Message | Required, min 10 chars, max 3000 chars                      |

- Valid field → green border
- Invalid field → red border + error message below
- Message field shows a live **character counter** (`0 / 3000`)
- Submit button shows a **spinner** while the request is in flight

### Server-side validation (contact.php)
Even if JS is disabled, PHP re-validates everything:
- `strip_tags()` + `htmlspecialchars()` on all inputs
- `filter_var($email, FILTER_VALIDATE_EMAIL)` for email
- Length checks on all fields
- **Honeypot** — a hidden field `name="website"` that bots fill; PHP silently discards those submissions
- **Rate limit** — max 3 submissions per 10 minutes per session
- Saves with a PDO prepared statement (no SQL injection possible)
- Returns `{ "success": true/false, "message": "..." }` as JSON

---

## 7. Database

### Table: `contact_messages`

```sql
CREATE TABLE `contact_messages` (
  `id`         INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name`       VARCHAR(100) NOT NULL,
  `email`      VARCHAR(254) NOT NULL,
  `subject`    VARCHAR(150) NOT NULL DEFAULT '(no subject)',
  `message`    TEXT         NOT NULL,
  `ip_address` VARCHAR(45)  NOT NULL DEFAULT '',
  `is_read`    TINYINT(1)   NOT NULL DEFAULT 0,
  `created_at` DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
);
```

### Reading messages in phpMyAdmin

1. Go to `http://localhost/phpmyadmin`
2. Click `portfolio_db` in the left sidebar
3. Click `contact_messages`
4. Click the **Browse** tab to see all submitted messages

### Useful SQL queries

```sql
-- View all messages, newest first
SELECT * FROM contact_messages ORDER BY created_at DESC;

-- Count unread messages
SELECT COUNT(*) AS unread FROM contact_messages WHERE is_read = 0;

-- Mark a message as read
UPDATE contact_messages SET is_read = 1 WHERE id = 1;

-- Mark all as read
UPDATE contact_messages SET is_read = 1;

-- Delete a message
DELETE FROM contact_messages WHERE id = 1;
```

---

## 8. Customisation Guide

| What                    | File          | What to change                                              |
|-------------------------|---------------|-------------------------------------------------------------|
| Your name               | `index.html`  | Search for `Gebrekidan Adane` and replace                   |
| Profile photo           | `index.html`  | Change `src="photo_2026-07-20_15-29-51.jpg"` on the `<img>`|
| Hero initials (fallback)| `index.html`  | `<span>GA</span>` near the avatar                          |
| Email address           | `index.html`  | Contact section + hero social link + footer                 |
| Phone number            | `index.html`  | Contact section `<a href="tel:...">`                        |
| GitHub URL              | `index.html`  | Hero social + footer social `href`                          |
| LinkedIn URL            | `index.html`  | Hero social + footer social `href`                          |
| Telegram URL            | `index.html`  | Hero social + footer social `href`                          |
| CV file                 | `cv/` folder  | Replace `Gkidan_cv.pdf`; update `href` in hero buttons      |
| Skill percentages       | `index.html`  | `data-width="92"` on each `.skill-fill` div                 |
| Skill labels/tags       | `index.html`  | Skills section text content                                 |
| Project cards           | `index.html`  | Each `<article class="project-card">` block                 |
| Typewriter phrases      | `main.js`     | `phrases` array in `initTypedHero()`                        |
| Color palette           | `style.css`   | `:root { }` variables at the top of the file               |
| Dark mode colors        | `style.css`   | `[data-theme="dark"] { }` block                            |
| DB credentials          | `contact.php` | Four `define()` constants at the top                        |
| Email notification      | `contact.php` | Uncomment the `mail()` block near the bottom               |

---

## 9. Responsive Breakpoints

All defined in `style.css` using `@media (max-width: ...)`:

| Breakpoint | Devices               | Key changes                                                    |
|------------|-----------------------|----------------------------------------------------------------|
| ≤ 1024px   | Large tablets         | Tighter hero gap, fluid about-grid column                      |
| ≤ 900px    | Tablets               | Hamburger nav, single-column hero / about / skills / contact   |
| ≤ 680px    | Large phones          | Smaller avatars, single-column contact form row                |
| ≤ 480px    | Phones                | Stacked hero buttons, full-width inputs, single-column cards   |
| ≤ 360px    | Very small phones     | Extra shrink on fonts, avatars, and contact detail layout      |

---

## 10. Security

| Protection             | How it works                                                        |
|------------------------|---------------------------------------------------------------------|
| SQL injection          | PDO prepared statements — no raw string interpolation               |
| XSS                    | `htmlspecialchars()` + `strip_tags()` on all user input             |
| Spam bots              | Honeypot field (`name="website"`, hidden with `display:none`)       |
| Form flooding          | Session-based rate limit — max 3 submissions per 10 minutes         |
| Sensitive data         | DB credentials are PHP constants, never exposed to the browser      |

**Production checklist before going live:**
- Change `DB_USER` and `DB_PASS` to a dedicated MySQL user (not `root`)
- Grant that user only `INSERT` and `SELECT` on `portfolio_db`
- Enable HTTPS on your hosting server
- Remove the sample rows from `database.sql` (or delete them via phpMyAdmin)

---

*Built with care in Bahir Dar, Ethiopia.*
