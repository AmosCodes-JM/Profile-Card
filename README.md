# Profile Card

An interactive profile card built with HTML, Tailwind CSS and vanilla JavaScript.

**Live demo:** https://profile-card-gold-two.vercel.app/

## Why I built it

This is one of the small practice projects from Week 1 of my winter study plan for modern JavaScript and Tailwind CSS. The HTML and styling were given, so the goal was to write all of the JavaScript myself and practise working with the DOM:

- selecting elements and changing their text and attributes
- responding to clicks with event listeners
- adding, removing and toggling CSS classes to show state
- reading form inputs, validating them and showing errors
- creating new elements and adding them to the page

These are the building blocks for the bigger CRUD app I'm working toward.

## Features

- Shows a profile with avatar, name, role, location, bio, skill tags and stats
- **Follow** and **Like** buttons that toggle their state and update the counts
- Dark mode toggle for the card
- An edit form that updates the name, role and bio on the card
- Add new skills as tags
- Form validation that highlights empty fields and shows an error message

## Built with

- HTML
- [Tailwind CSS](https://tailwindcss.com/) (via the Play CDN) plus a small custom stylesheet
- Vanilla JavaScript (no frameworks)
- Deployed on [Vercel](https://vercel.com/)

## Run it locally

1. Clone this repository.
2. Open `index.html` in your browser, or use the VS Code Live Server extension.

No install or build step is needed.

## What's next

- Remove a skill by clicking its tag (event delegation)
- Add a skill by pressing Enter
- Save the profile to `localStorage` so it survives a page refresh
