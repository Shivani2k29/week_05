# 🎵 Music App — Week 5 Internship Assignment (Upzenix)

A Spotify-inspired music app built with React, Redux Toolkit, and React Router.

## Features
- Responsive UI with SongCard, Sidebar, and Playback bar
- State management using Redux Toolkit
- Genre filtering (Pop, Hip-Hop, Rock)
- Song details page
- Playback UI (Play/Pause)
- Loading and error states (simulated async behavior)
- Dark/Light theme toggle

## Note on API
Real Shazam Core API (via RapidAPI) required a credit card for subscription, which wasn't available. So mock data was used instead, with simulated async loading and error states (using Redux Toolkit's `createAsyncThunk`) to replicate real API behavior.

## Tech Stack
- React
- Redux Toolkit
- React Router
- Axios (installed for future real API integration)

## Getting Started
```
npm install
npm start
```
