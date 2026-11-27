# StudyCircle

StudyCircle is a student study-partner prototype built for the CSC Winter Sparkathon. It helps a student find example study partners, open a focused study room, and review completed sessions.

## Run it on your computer

1. Open PowerShell in this folder: `C:\Users\reese\Downloads\StudyCircle`.
2. Install project packages once with `npm.cmd install`.
3. Start the website with `npm.cmd run dev`.
4. Open [http://localhost:3000](http://localhost:3000) in your browser.
5. Keep PowerShell open while you use the site. Press **Ctrl+C** in that window to stop it.

If PowerShell says that `npm` scripts are blocked, use the `.cmd` form shown above (`npm.cmd`), which works around that PowerShell script-policy issue without changing your computer's security settings.

## What you can try

- **Home (`/`)** — read about StudyCircle and follow the call to action.
- **Find your StudyCircle (`/find`)** — enter study preferences and view sample partner suggestions.
- **Study room (`/room`)** — set a goal and use the focus timer. Open `/room` in a second tab on the same computer to preview room updates between tabs.
- **Progress (`/progress`)** — see sessions saved by this browser.

## Important prototype details

The partner profiles are sample data, not real students. Room updates work between tabs in the same browser on the same computer, not between different people's devices. Progress is stored in this browser. There is no login, shared online database, or paid API yet.

## Project structure

- `src/app/` contains the website pages and global styles. The folders inside it map to URLs, such as `src/app/room/` for `/room`.
- `src/app/` contains the website pages, shared page layout, and global styles. The folders inside it map to URLs, such as `src/app/room/` for `/room`.
- `src/lib/` contains shared browser progress-storage logic.
- `HACKATHON_SUBMISSION.md` contains the Devpost text draft, demo steps, limitations, and a narration script.

## Checks

- `npm.cmd run lint` checks code style and common mistakes.
- `npm.cmd run build` checks types and creates the production version of the app.

Both checks passed on 24 November 2026.
