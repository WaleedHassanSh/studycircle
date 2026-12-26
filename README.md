# StudyCircle

[Open the live application](https://studycircle-hazel.vercel.app/)

StudyCircle is a React student directory and study group planner. Search for classmates by name, username or email, filter by topic, and open a profile to see study preferences. Choose a group and compare the members’ preferred times before saving a session.

## Run locally

Install Node.js with npm. This project was built with Node.js 24.

```bash
git clone https://github.com/WaleedHassanSh/studycircle.git
cd studycircle
npm ci
npm run dev
```

Open the local URL printed by Vite, usually http://localhost:5173. An internet connection is required to load the directory. No API key or environment file is required.

To check the production build locally, run the following commands.

```bash
npm run build
npm run preview
```

## Pages

| Path | What you can do |
| --- | --- |
| `/` | Search and filter students, switch between grid and list views, or add and remove members. |
| `/students/:id` | View a student's username, email, city, topics and preferred study time. Try `/students/1`. |
| `/group` | Check membership, enter a session topic, compare preferred times, save a plan, edit it or clear it. |

The header shows the current group size and a light/dark mode switch. React Router keeps navigation inside the app. The Vercel configuration lets a browser open or refresh a profile or group URL directly.

## Data and implementation

- The app requests [JSONPlaceholder users](https://jsonplaceholder.typicode.com/users) with `fetch` inside `useEffect`. A loading message appears while the request runs. A failed request offers a retry button.
- The public API provides fictional identities and contact fields. The topics, time preferences and illustrations are local examples. The site has no connection to a university records system.
- `src/studyData.js` matches preferences by ID with `find()`. It uses destructuring, spread, arrow functions and `filter()` for the search.
- `src/App.jsx` manages requests and shared state. `GroupContext` makes the selected IDs, session and update functions available to the header, cards, profile and group page.
- `src/Directory.jsx` renders reusable components with props, `map()`, stable keys and conditional JSX. `src/Group.jsx` uses a controlled form with validation and event handlers.
- `src/index.css` uses Flexbox and media queries. Static illustrations are in `public/`.
- Member IDs and the session plan are stored only in this browser's local storage. Removing a member does not delete the saved plan. No accounts, invitations or server updates are involved.

## Quick demonstration

1. Select **React** and search for **Bret**. Open Leanne Graham's profile and add her to the group.
2. Return to the directory, clear the search and add Patricia Lebsack. Open **My group**.
3. Enter **React revision** and select **Weekday evenings**. Both sample members prefer that time. Save the plan and reload the page.
4. Edit or clear the plan and remove the members. Try an unmatched search and reset the filters.
