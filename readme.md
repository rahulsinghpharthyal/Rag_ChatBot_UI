# Frontend – RAG Assistant

This is the **frontend** of the RAG Assistant application. It is built using **Next.js (App Router)**, **React**, **Tailwind CSS**, and **shadcn/ui**. The frontend handles user interactions such as chatting, uploading PDFs, switching between normal chat and RAG-based chat, and managing light/dark themes.

---

## What This Frontend Does (Simple Explanation)

* Users can **chat normally** with the AI (general questions).
* Users can **upload a PDF** and then ask questions **based on that PDF** (RAG mode).
* The UI automatically decides whether to:

  * call **Normal Chat API**, or
  * call **RAG Chat API** (when a PDF is active).
* Supports **light & dark mode** globally.
* Clean, responsive chat UI similar to modern AI chat apps.

---

## Tech Stack

### Core

* **Next.js 14+ (App Router)**
* **React**
* **TypeScript**

### Styling

* **Tailwind CSS**
* **CSS Variables (for theming)**
* **shadcn/ui components**
* **tw-animate-css**

### Utilities

* **next-themes** – theme management (light/dark)
* **lucide-react** – icons

---

## Folder Structure (Important Parts)

```
frontend/
├── app/
│   ├── layout.tsx        # Root layout (ThemeProvider, globals)
│   ├── page.tsx          # Main chat page
│   └── globals.css       # Global styles & theme variables
│
├── components/
│   ├── chat/
│   │   ├── ChatInput.tsx   # Input box + PDF upload
│   │   ├── ChatHeader.tsx  # Header (mode switch, clear PDF)
│   │   └── ChatMessages.tsx
│   │
│   ├── theme-provider.tsx # Light/Dark theme provider
│   └── ui/                # shadcn/ui components
│
├── lib/
│   └── utils.ts           # Helper utilities (cn, etc.)
│
├── .env.local             # Environment variables
└── README.md              # This file
```

---

## Environment Variables

Create a `.env.local` file in the frontend root:

```
NEXT_PUBLIC_API_BASE_URL=http://localhost:5000
```

### Why `NEXT_PUBLIC_`?

* Frontend code runs in the browser
* Only variables prefixed with `NEXT_PUBLIC_` are accessible

---

## How Chat Works (Important Logic)

### Chat Modes

The frontend supports **two chat modes**:

1. **Normal Chat**

   * Used when no PDF is uploaded
   * Calls `/chat` backend endpoint

2. **RAG Chat**

   * Activated automatically after PDF upload
   * Calls `/chat/rag` backend endpoint

---

### Decision Logic (In Simple Words)

* If **PDF is uploaded** → use **RAG chat**
* If **no PDF** → use **Normal chat**

This logic lives in the **chat page**, not inside the input component.

---

## ChatInput Component Responsibilities

`ChatInput.tsx` only handles:

* Text input
* Enter-to-send behavior
* PDF upload UI
* Showing uploaded PDF name

It does **NOT**:

* Decide chat mode
* Call APIs directly

This keeps the component clean and reusable.

---

## Theme System (Light / Dark)

### How Theme Works

* Theme is controlled using **next-themes**
* `ThemeProvider` wraps the app in `layout.tsx`
* Theme values are defined in `globals.css`

### Where Theme Is Applied

* `.dark` class is added to `<html>` automatically
* Tailwind uses CSS variables like:

  * `bg-background`
  * `text-foreground`
  * `border-border`

No component-level theme hacks are needed.

---

## globals.css (What It Does)

* Defines **light theme** in `:root`
* Defines **dark theme** in `.dark`
* Maps CSS variables to Tailwind tokens
* Applies base styles to `body`

This makes the entire UI theme-aware automatically.

---

## How to Run the Frontend

### 1. Install dependencies

```bash
npm install
```

or

```bash
yarn install
```

---

### 2. Start the development server

```bash
npm run dev
```

---

### 3. Open in browser

```
http://localhost:3000
```

---

## Common Developer Notes

* Do NOT use `crypto.randomUUID()` in client components
* Use backend-generated IDs or `uuid` library if needed
* Keep API URLs centralized using env variables
* Keep business logic in pages/hooks, not UI components

---

## Who Is This For?

* Developers integrating RAG-based chat systems
* Anyone learning how to separate UI, logic, and API layers
* Teams building AI chat products with document support

---

## Final Notes

This frontend is designed to be:

* Clean
* Scalable
* Easy to understand (even for non-technical readers)

If you understand this README, you understand **how the entire frontend works**.
