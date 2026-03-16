# skill-demo — AI Agent: Skills vs No Skills

A Next.js project that demonstrates, side by side, the difference between an AI agent that uses a **skill** and one that does not — using a simple Task List application (add, complete, delete tasks).

---

## What This Project Demonstrates

Both versions of the Task Manager are generated from the **exact same prompt**.  
The only difference is whether the AI agent reads a skill file before generating output.

| | Agent | Behavior |
|---|---|---|
| ✅ | **With Skill** | Reads `frontend-design/SKILL.md` → makes deliberate design decisions |
| ❌ | **Without Skill** | No skill file → defaults to generic training patterns |

---

## Features

### Task Manager — With Skill
- Dark navy background with **purple / cyan / red** accent palette
- Gradient `TASKS.` logo using Syne display font + Space Mono body
- Three stat cards: **Total / Open / Done** with glowing colored numerals
- Animated task rows: slide-in entrance, cyan hover glow, translateX shift
- Custom checkbox with red glow when task is marked done
- Gradient progress bar with a glowing cyan dot at the tip
- Full CSS custom property system (`--purple`, `--cyan`, `--red`, etc.)

### Task Manager — Without Skill
- White / gray background, centered card layout with shadow
- Inter / system-ui font, Tailwind indigo (`#6366f1`) button
- Native HTML checkbox with `accent-color`
- Plain `"X of Y completed"` text counter
- No animations beyond button `:hover`

### Demo Routes

| Route | Description |
|---|---|
| `/` | Landing page with navigation to all views |
| `/with-skill` | Full With-Skill Task Manager |
| `/without-skill` | Full Without-Skill Task Manager |
| `/compare` | **Split-screen side-by-side** (best for demos) |

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Inline styles + plain CSS in HTML files |
| Fonts | Syne, Space Mono (Google Fonts) |
| AI Agent | Claude (`claude-sonnet-4-6`) |
| Skills | `frontend-design/SKILL.md` |

---

## Run Locally

**Step 1 — Create the Next.js app**
```bash
npx create-next-app@latest skill-demo --typescript --app
cd skill-demo
```

**Step 2 — Replace the `app/` folder**  
Copy all files from `nextjs-demo/app/` into your project's `app/` folder.

**Step 3 — Add HTML files to `/public`**
```bash
cp with-skill.html    public/with-skill.html
cp without-skill.html public/without-skill.html
```

**Step 4 — Start the dev server**
```bash
npm run dev
```

**Step 5 — Open in browser**
```
http://localhost:3000          → Landing page
http://localhost:3000/compare  → Side-by-side demo (recommended)
```

---

## Project Structure

```
skill-demo/
├── app/
│   ├── layout.tsx
│   ├── page.tsx                 ← Landing page
│   ├── with-skill/
│   │   └── page.tsx             ← With-Skill route
│   ├── without-skill/
│   │   └── page.tsx             ← Without-Skill route
│   └── compare/
│       └── page.tsx             ← Side-by-side route
├── public/
│   ├── with-skill.html          ← Generated WITH skill applied
│   └── without-skill.html       ← Generated WITHOUT skill
└── package.json
```

---

## Example Usage

1. Open `http://localhost:3000/compare` in full screen
2. **Left panel** → With-Skill Task Manager
3. **Right panel** → Without-Skill Task Manager
4. Add, complete, and delete tasks in both panels
5. Observe the difference in typography, color, layout, animations, and polish

---

## Prompts Used

Both agents received the **same prompt**:

```
Build a Task Manager UI with the following features:
- Add a new task
- Mark a task as complete
- Delete a task
- Show a count of total, open, and done tasks
- Show a progress indicator

Implement in plain HTML, CSS, and JavaScript. No frameworks.
```

The With-Skill agent read `frontend-design/SKILL.md` before responding.  
The Without-Skill agent received only the prompt above with no pre-reading.

---

## Key Takeaway

> A **skill** is a `SKILL.md` file Claude reads before generating output.  
> It contains typography rules, color systems, layout directions, motion patterns,  
> and a list of forbidden generic patterns.

```
Same prompt  +  no skill  =  median AI output
Same prompt  +  skill     =  expert-level, intentional output
```

Skills live in `/mnt/skills/public/` and are **detected automatically** —  
no special prompt wording is needed to activate them.