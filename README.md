# Pokedex — Next.js

A Pokédex built with the Next.js App Router, rebuilt from an earlier React + Vite
version as a school project.

## Stack

- Next.js 16 (App Router, Cache Components)
- React 19
- TypeScript
- Plain CSS with theme tokens
- [PokeAPI](https://pokeapi.co/) for the data

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # ESLint
```

## Features

- 100 Pokémon fetched server-side from PokeAPI and cached with `use cache`
- Responsive card grid
- Flip cards showing base stats, height and weight
- Light and dark theme, persisted in `localStorage` and applied before hydration
- Sticky header with a blur once the page is scrolled
- Loading and error states handled by the App Router

## Structure

```
src/
  app/
    layout.tsx        root layout, fonts, metadata and theme bootstrap
    page.tsx          home page, renders the Pokémon grid
    loading.tsx       loading UI
    error.tsx         error boundary
    globals.css       theme tokens and base styles
  components/
    Header.tsx        sticky header
    ThemeToggle.tsx   light/dark toggle
    PokemonCard.tsx   flip card
    Loader.tsx
    icons/
  lib/
    pokemon.ts        PokeAPI client, types and caching
  styles/
    header.css
    pokemon-card.css
    loader.css
    error.css
```
