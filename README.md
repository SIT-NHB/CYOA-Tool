# CYOA Tool

Front-end for the **CYOA Teacher — Educator Creation Tool**, a "Choose Your Own Adventure"
game-room builder for classrooms. Built from the Figma designs (NHB CYOA) as a React + Vite app.

## Screens

The app routes through the full teacher flow:

| Route | Screen |
| --- | --- |
| `/` | Landing — game rooms dashboard |
| `/add-game` | Landing with the "Create a new game room" dialog |
| `/configure` | Game room — review chapter & set duration (Step 1/3) |
| `/quiz-list` | Quiz list — review questions (Step 2/3) |
| `/published` | Published — room code |
| `/live` | Live game room — overview |
| `/quiz-results` | Quiz results |
| `/build` | Build your own adventure (Step 1/4) |
| `/preview` | Game preview (Step 3/4) |

The screens are linked, so you can click through the flow (Add Game → configure → quiz list →
published, and Build your own adventure → preview → quiz list).

## Design system

Design tokens (colours, spacing, radius, type scale) live in
[`src/styles/tokens.css`](src/styles/tokens.css), mirroring the Figma variables. Shared UI
primitives are in [`src/components/ui.jsx`](src/components/ui.jsx). Type uses **Space Grotesk**
(Google Fonts) with a system fallback for the body face (Supreme in the source design).

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL. Build a production bundle with `npm run build`.
