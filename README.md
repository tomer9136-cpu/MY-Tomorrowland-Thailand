# MY Tomorrowland Thailand 2026

Mobile-first, unofficial, offline-first festival planner. Static HTML/CSS/JavaScript — no build command or backend.

## Publish to Cloudflare Pages
Connect this repository under Workers & Pages → Create application → Pages → Connect to Git; choose the `main` branch, leave build command blank, and use `/` as the output directory.

## Android installation
Open the deployed HTTPS URL in Chrome → ⋮ → Install app / Add to Home screen. Open while online first and test airplane mode. Venue map and native lock-screen alerts are **not** implemented.

## Features
- Browse three festival dates and seven stages; search/filter by stage and priority.
- Mark a set **Must** (green) or **Maybe** (yellow).
- Personal schedule, overlap warnings, timeline, Thailand local clock and countdown.
- Saves selections in local storage on each device. Text share does **not** sync changes between devices.
- Installable PWA with offline asset caching and language switch (English/Hebrew).

## Data caveat
The timetable is a frozen snapshot in the embedded timetable data; verify schedule changes against the official festival before travel and while connected. This is not affiliated with Tomorrowland.