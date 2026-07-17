# Documentation system Prompt

I want to build a **Learning Hub** for my personal portfolio website.

The goal is **not a traditional blog**, but a searchable digital knowledge base where I document everything I learn.

The implementation should prioritize:

* simplicity
* maintainability
* fast loading
* clean UI
* markdown-first workflow
* no backend
* no database

The content should live entirely inside the repository so it is version controlled with Git.

---

# Tech Stack

Use:

* React + Vite (keep existing project)
* TypeScript
* React Router
* react-markdown
* remark-gfm
* rehype-highlight
* gray-matter
* Fuse.js (for fuzzy search)

Do not introduce a CMS.

Do not use a database.

Everything should be generated from markdown files.

---

# Folder Structure

```text
src/
    pages/
        Learn/
            Learn.tsx
            Article.tsx

    components/
        SearchBar.tsx
        LearningCard.tsx
        MarkdownRenderer.tsx
        Tag.tsx

    lib/
        loadArticles.ts
        search.ts

content/
    semiconductor/
    react/
    javascript/
    linux/
    cpp/
    ai/

public/
```

Every article should simply be a markdown file.

Example

```md
---
title: React Hooks
description: Understanding hooks
date: 2026-07-16
tags:
  - react
  - frontend
category: React
readingTime: 8
---

# React Hooks

Content...
```

---

# Step 1 — Create Learning Page

Create a page called

```
/learn
```

Top section contains

```
Learning Hub
```

Subtitle

```
A collection of everything I learn while building software, working with semiconductor data, experimenting with AI, and exploring technology.
```

---

# Step 2 — Load Markdown Files

Automatically load every markdown file inside

```
content/
```

Parse frontmatter.

Extract

* title
* description
* date
* category
* tags
* slug
* reading time

Generate an array

```ts
interface Article {
    title: string
    description: string
    slug: string
    category: string
    tags: string[]
    date: string
    readingTime: number
    content: string
}
```

---

# Step 3 — Gallery

Display articles as responsive cards.

Each card should show

* title
* description
* category
* tags
* date
* reading time

Cards should have subtle hover animation.

Grid should be responsive.

---

# Step 4 — Search

Add a search bar.

Search should work across

* title
* description
* tags
* category

Use Fuse.js.

Results should update instantly.

If no results are found show

```
No articles found.
```

---

# Step 5 — Categories

Above the gallery show filter chips.

Example

```
All

React

Linux

Semiconductor

AI

JavaScript

C++

IoT
```

Selecting a chip filters the gallery.

Search and category filters should work together.

---

# Step 6 — Sort

Allow sorting by

* Newest
* Oldest
* Alphabetical

Default

Newest

---

# Step 7 — Article Page

Clicking a card opens

```
/learn/:slug
```

The page renders the markdown.

Use

react-markdown

Support

* headings
* lists
* tables
* code blocks
* blockquotes
* task lists
* images
* links

Use syntax highlighting.

Support GitHub Flavored Markdown.

---

# Step 8 — Table of Contents

Automatically generate a table of contents from

```
## headings
```

Show it on desktop.

Hide on mobile.

Clicking an item scrolls smoothly.

---

# Step 9 — Reading Progress

Show a progress bar at the top while scrolling.

---

# Step 10 — Previous / Next

At the bottom show

Previous Article

Next Article

based on publish date.

---

# Step 11 — Related Articles

Show

```
You may also like
```

based on overlapping tags.

---

# Step 12 — Code Blocks

Support

* copy button
* syntax highlighting
* line wrapping
* horizontal scrolling

---

# Step 13 — Dark Mode

Integrate with existing portfolio theme.

No separate styling system.

Reuse existing colors.

---

# Step 14 — Performance

Load only metadata on the Learn page.

Only load markdown content when an article is opened.

Use lazy loading.

---

# Step 15 — SEO

Each article should automatically generate

* page title
* description
* OpenGraph tags

using its frontmatter.

---

# Step 16 — Nice Empty States

If there are no markdown files show

```
Nothing here yet.

I'm continuously documenting what I learn.
Come back soon.
```

---

# Step 17 — Future-proof

Design the architecture so future features can be added easily, such as

* nested categories
* bookmarks
* article series
* estimated reading progress
* backlinks
* search indexing
* RSS feed
* tag pages

without major refactoring.

---

# UI Style

Use the existing portfolio design language.

Minimal.

Professional.

Developer-focused.

Cards should resemble documentation rather than marketing.

Spacing should be generous.

Avoid unnecessary animations.

Keep typography highly readable.

---

# Deliverables

Implement incrementally.

After each major step:

1. Ensure the application compiles.
2. Keep commits logically separated.
3. Avoid placeholder code.
4. Explain any architectural decisions before moving to the next step.
5. Keep components modular and reusable.

---

Instead of calling it **"Blogs"**, consider naming it **Learn**, **Knowledge Base**, **Notes**, or **Digital Garden**. Since I am documenting my learning rather than publishing opinion pieces, one of those names better sets expectations for visitors.

