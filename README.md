# Habit Planner

A mobile-first web app for planning a week around eight life areas (study, gym, projects, outings, family, friends online, friends in person, worship) and checking off habits each day.

Built with React, Vite and Tailwind CSS. Supabase (PostgreSQL) comes in step 4.

## Run it

```bash
npm install
npm run dev     # start the app locally
npm test        # run the unit tests
npm run lint
npm run build   # production build in dist/
```

## Build steps

- [ ] 1. Sketch the screens and list real habits
- [ ] 2. Set up the project (code done; deploy to Vercel or Netlify still to do)
- [x] 3. Habits screen with sample data
- [ ] 4. Create the tables in Supabase
- [ ] 5. Connect the app to the database and add sign-in
- [ ] 6. Habits screen: add, edit, pause
- [ ] 7. Week plan
- [ ] 8. Progress: week strip and streaks
- [x] 9. Installable on a phone or tablet (PWA)
- [ ] 10. Use it for two weeks, then fix what gets in the way

The Goals, Journal and Look back screens are early versions of ideas the plan keeps for later. Data is saved in the browser of the device you use, until step 5 moves it to the database.

## Where things are

- `src/App.jsx`: the page tabs and all the state
- `src/components/`: one file per piece of the screen, such as `HabitTile.jsx`, `WeekStrip.jsx` and `YearPoster.jsx`
- `src/components/HabitArt.jsx`: the drawings on the tiles
- `src/lib/`: the rules (what is due, what counts as done, streaks, dates) and their tests
- `src/data/mockData.js`: areas, habits, and example goals, until the database replaces them
