# StudyCircle — hackathon submission draft

Use this as a starting point for the CSC Winter Sparkathon Devpost entry. Replace the bracketed details and make sure every statement still matches the version you submit.

The official listing gives a submission deadline of **30 November 2026 at 12:00 a.m. Pacific Time** (8:00 a.m. UK time that day). Check the Devpost countdown before submitting in case the event page changes.

## Project name

StudyCircle

## Short description

StudyCircle helps students find supportive study partners, focus together, and notice the progress they make.

## Problem

Studying can feel isolating, and it can be hard to find classmates who share your subjects, schedule, and goals. Without a little encouragement or structure, students can struggle to stay consistent.

## What we built

StudyCircle is a student collaboration prototype. Students enter their course, subjects, goal, and preferred study time to see example study-partner suggestions. They can open a study room with a shared goal and focus timer, then see completed sessions on a simple progress page.

## Demo flow

1. Open the landing page and choose **Find your StudyCircle**.
2. Enter a course, subjects, a goal, and a study time.
3. Review the suggested study partners and choose **Study together**.
4. In the room, change the goal and start a short timer.
5. For the live-sync preview, open `/room` in a second browser tab on the same computer. Show that the goal, timer, and participant count update between tabs.
6. Let a one-minute timer finish, then show the completed session on `/progress`.

## Important demo limitations

- Match cards and study partners are sample profiles, not real students.
- The live-sync preview uses the browser's `BroadcastChannel` API and only syncs tabs in the same browser on the same computer. It is not a shared room across devices.
- Completed sessions and the weekly progress view are stored in this browser on this device.
- There is no account, database, or external API in this prototype.

Be clear about these limits in the demo. Do not present the sample people or local-only sync as a production service.

## Tools and technologies

- Next.js App Router, React, and TypeScript
- Tailwind CSS 4 and custom CSS
- Lucide icons
- Browser `BroadcastChannel` for same-browser-tab live-sync preview
- Browser `localStorage` for local study goals and completed-session history
- ChatGPT (OpenAI) for brainstorming, code generation, debugging, and implementation assistance

## Run the demo locally

From PowerShell in the project folder, run `npm.cmd run dev`, then open `http://localhost:3000`. Keep PowerShell open while demonstrating the site.

## AI-use disclosure draft

We used ChatGPT to help plan and implement the StudyCircle prototype, including the Next.js and TypeScript pages, styling, sample matching logic, focus timer, same-browser-tab room sync, and local progress view. The production build and lint check completed successfully with ChatGPT's assistance. Before submitting, our team will review the code and make sure we can explain the main user flow and its limits. No real student data, paid API, authentication service, or production database is used.

Review this disclosure and adjust it if other AI tools, templates, code, datasets, or pre-existing assets are included in the final submission.

## Details to add before submitting

- Team member name(s): `[add your team member name(s)]`
- Public demo/site link: `[add after deploying the project]`
- Public source or project link: `[add the link required by the award/submission you choose]`
- Demo video/screenshots: `[add the final evidence]`
- Any pre-existing code, designs, or other major assets: `[disclose any that existed before the hackathon; otherwise state none]`

## Suggested 90-second narration

“Studying can feel like doing everything alone, and it’s not always easy to find people with the same subjects and study rhythm. StudyCircle is a prototype that helps students find their kind of study group. I’ll enter a course, subjects, and a preferred time to see example partner suggestions. From a match, I can open a room, set a shared goal, and start a focus session. The room can sync its goal and timer between tabs on this computer, and after a session the progress page records the win locally. The profiles are examples, and this prototype’s syncing and progress are local rather than cross-device. We built it with Next.js, React, TypeScript, and browser features, with ChatGPT assisting our coding and debugging.”
