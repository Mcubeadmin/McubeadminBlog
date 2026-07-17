---
title: React Hooks — A Practical Guide
description: Understanding the core React hooks — useState, useEffect, useRef, and useMemo — with real-world examples from my projects.
date: 2026-07-14
tags:
  - react
  - frontend
  - hooks
category: React
readingTime: 8
---

# React Hooks — A Practical Guide

Hooks are the foundation of modern React. Here's what I've learned using them in production.

## useState

The most basic hook. It lets you add state to functional components.

```jsx
const [count, setCount] = useState(0);
const [user, setUser] = useState(null);
```

### Functional Updates

When the new state depends on the previous state, use the functional form:

```jsx
setCount(prev => prev + 1);
```

This avoids stale closure issues.

## useEffect

Useful for side effects: data fetching, subscriptions, DOM manipulation.

```jsx
useEffect(() => {
  fetch('/api/data')
    .then(res => res.json())
    .then(setData);
}, []); // Empty deps = run once on mount
```

### Cleanup Function

Always clean up subscriptions and listeners:

```jsx
useEffect(() => {
  const sub = source.subscribe(handleEvent);
  return () => sub.unsubscribe(); // Runs on unmount
}, []);
```

## useRef

Two use cases: holding a mutable value that persists across renders, and referencing DOM elements.

```jsx
const inputRef = useRef(null);
// ...
<input ref={inputRef} />

// Focus on mount
useEffect(() => {
  inputRef.current?.focus();
}, []);
```

## useMemo

Avoid recomputing expensive values on every render:

```jsx
const sortedItems = useMemo(() => {
  return items.sort((a, b) => a.name.localeCompare(b.name));
}, [items]);
```

## Key Takeaways

| Hook | When to Use |
|------|------------|
| useState | Local component state |
| useEffect | Side effects, data fetching |
| useRef | DOM refs, mutable values |
| useMemo | Expensive computations |
| useCallback | Stable function references |

> **Rule of Hooks**: Only call hooks at the top level of your component. Never inside loops, conditions, or nested functions.