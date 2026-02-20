# SoloFuel MVP

Lightweight single-page app to help someone living alone plan and track meals daily.

## What it includes

- Profile setup: calorie goal, protein goal, dietary preference, mood, cycle phase.
- Ingredient inventory list.
- Recipe suggestions scored by:
  - inventory match
  - mood
  - cycle phase
  - macro goals
- One-click "Cook This" logging from suggested recipes.
- Manual cook log entries.
- Automatic daily calorie/protein total from today’s cook log.
- Recipe link import from YouTube and Instagram.
- Local persistence via browser `localStorage`.

## Run locally

1. From project root:
   - `python3 -m http.server 8000`
2. Open:
   - `http://localhost:8000`

No build step and no dependencies required.
