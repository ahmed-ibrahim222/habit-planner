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
- [x] 3. Today screen with sample data
- [ ] 4. Create the tables in Supabase
- [ ] 5. Connect the app to the database and add sign-in
- [ ] 6. Habits screen: add, edit, pause
- [ ] 7. Week plan
- [ ] 8. Progress: week strip and streaks
- [ ] 9. Installable on the phone (PWA)
- [ ] 10. Use it for two weeks, then fix what gets in the way

## Where things are

- `src/App.jsx`: the Today screen and its state
- `src/components/`: the habit tile and the progress ring
- `src/lib/habits.js`: the rules (what is due today, what counts as done) and their tests
- `src/data/mockData.js`: areas and habits, until the database replaces them
