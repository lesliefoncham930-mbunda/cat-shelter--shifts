# cat-shelter--shifts
git init
git add .
git commit -m "Cat Shelter Shifts app"
git branch -M main
git remote add origin https://github.com/<your-username>/shelter-shifts-app.git
git push -u origin main
# 🐾 Cat Shelter Shifts

**A mobile app that lets the volunteers of a small cat shelter fill, swap and prepare for their shifts without the coordinator spending her evenings on the phone.**

![Expo](https://img.shields.io/badge/Expo-SDK%2058-000020?logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React%20Native-0.88-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)
![Platform](https://img.shields.io/badge/platform-Android%20%7C%20iOS-lightgrey)
![License](https://img.shields.io/badge/license-MIT-green)
<img width="720" height="1600" alt="catshelter1" src="https://github.com/user-attachments/assets/a9b66276-7ef6-446c-b68b-4baf3f3bb67b" />
<img width="720" height="1600" alt="catshelter2" src="https://github.com/user-attachments/assets/969f2a02-9b44-49a3-a95a-c14856ef2e4f" />
<img width="720" height="1600" alt="catshelter3" src="https://github.com/user-attachments/assets/ad4a1c05-6ce0-4326-a4ac-e58f8d91a203" />
<img width="720" height="1600" alt="cat4" src="https://github.com/user-attachments/assets/4d2621fd-c6b7-4e81-a577-a9644489b853" />
<img width="720" height="1600" alt="catshelter4" src="https://github.com/user-attachments/assets/8d665642-41ef-4c4a-8fc9-cb7c0a8481d1" />
<img width="720" height="1600" alt="catshelter5" src="https://github.com/user-attachments/assets/014ff3f9-ae82-448f-ad2f-84909d8f825e" />
<img width="720" height="1600" alt="catshelter6" src="https://github.com/user-attachments/assets/5c835779-70a8-4f03-a92a-f3a1433cef9d" />

Course project for the UX design course at **Savonia University of Applied Sciences**, Bachelor of Engineering, Internet of Things.
Author: **Leslie Foncham Mbunda**

![The three screens: Shifts, Shift details and Cats](docs/screenshots/screens.png)

---

## Contents

- [The problem](#the-problem)
- [What the app does](#what-the-app-does)
- [Screens](#screens)
- [Personas](#personas)
- [Getting started](#getting-started)
- [Demo script](#demo-script)
- [Project structure](#project-structure)
- [Design process](#design-process)
- [Limitations](#limitations)
- [Credits](#credits)

---

## The problem

The shelter has about **40 volunteers** and **30 cats**. Shifts are planned in a shared spreadsheet and a WhatsApp group with 40 members. The case lists six problems:

| # | What goes wrong today |
|---|---|
| P1 | Empty shifts are noticed the day before, and the coordinator spends her evenings phoning people. |
| P2 | The chat gets about 200 messages a week, and shift swaps get lost in it. |
| P3 | Two people turn up for one shift and nobody for another. |
| P4 | New volunteers sign up for tasks they are not trained for, such as giving medication. |
| P5 | Notes about individual cats live on paper at the shelter ("Miro bites when picked up"). |
| P6 | The driver gets vet-trip details by phone and often lacks the clinic address or the right carrier. |

The coordinator's wish: *"The app should be easy, fast and user-friendly."*

## What the app does

| Problem | Solution in the app |
|---|---|
| P1 Late gaps | A week strip with red dots on days with open spots, an **Open spots** list, a coordinator dashboard, and an **Ask available volunteers** button |
| P2 Lost swaps | **I can't make it: ask for a swap** on the shift itself; others see it and take it over with one tap |
| P3 Double booking | Every shift shows "1/2" with empty spots drawn as dashed circles; full shifts can't be booked |
| P4 Untrained sign-ups | Medication shifts show 🔒 **Needs medication training**, and the button is locked with an explanation |
| P5 Paper notes | Cat notes with warning tags inside every shift, plus a searchable **Cats** screen |
| P6 Missing vet details | A vet-trip card with the cat, carrier, clinic, address and time, plus **Open map** and **Call clinic** buttons |

Also included: a **large text** mode for the retired volunteer, a confirmation message after every action, and a demo persona switch.

## Screens

| Screen | What it shows |
|---|---|
| **1 Shifts** (home) | Greeting, *Your next shift* card, 7-day strip, filters *By day / Open spots / My shifts*, coordinator numbers, shift cards |
| **2 Shift details** | Requirements, vet-trip card, who's coming, cats on this shift, task list, one main action button |
| **3 Cats** | Search, filters (*Handle with care*, *Medicine*, *Foster*), expandable notes |

![The app as four personas see it](docs/screenshots/personas.png)

*From left: coordinator dashboard, retired volunteer with large text, driver's vet trip, new volunteer locked out of a medication shift.*

## Personas

Tap **Aa ▾** in the top right corner of the app to log in as any of them.

| Persona | Role | How the app adapts |
|---|---|---|
| **Leena** | Coordinator | Dashboard with open spots, swap requests and % filled; can ask all free volunteers at once |
| **Aino** | Student volunteer | Finds open spots fast; swaps with one tap |
| **Matti** | Retired volunteer, old phone | Large text switches on automatically; his Tuesday shift is shown first |
| **Pekka** | Volunteer driver | Opens on *My shifts*; all vet-trip details in one card |
| **Sofia** | New volunteer | Medication shifts and medicine notes are locked |

## Getting started

### What you need
- **Node.js 20 LTS or newer** — https://nodejs.org (restart your computer after installing)
- The **Expo Go** app on your phone — [Android](https://play.google.com/store/apps/details?id=host.exp.exponent) · [iPhone](https://apps.apple.com/app/expo-go/id982107779)
- Your phone and computer on the **same Wi-Fi** network

### Easiest way on Windows
1. Download or clone this repository.
2. Open the project folder and double-click **`START-APP.bat`**.
3. Scan the QR code: with **Expo Go** on Android, or with the **Camera** app on iPhone.

If your phone can't connect (for example on school Wi-Fi such as eduroam), use **`START-APP-TUNNEL.bat`** instead.

### From a terminal (Windows, macOS, Linux)
```bash
git clone https://github.com/<your-username>/shelter-shifts-app.git
cd shelter-shifts-app
npm install
npx expo start
```
Then scan the QR code. Other options:

| Command | What it does |
|---|---|
| `npx expo start --tunnel` | Works when phone and computer are on different networks |
| `npx expo start --clear` | Clears the cache if the app shows old code |
| Press `a` in the terminal | Opens an Android emulator |
| Press `i` in the terminal | Opens the iOS simulator (macOS only) |

### Run it in a web browser (optional)
```bash
npx expo install react-dom react-native-web @expo/metro-runtime
npx expo start --web
```

### Troubleshooting

| Problem | Fix |
|---|---|
| `npm` is not recognized | Install Node.js and restart the computer |
| "running scripts is disabled" (PowerShell) | Run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`, then try again |
| Phone can't connect or loads forever | Check both are on the same Wi-Fi, or use `npx expo start --tunnel` |
| "Project is incompatible with this version of Expo Go" | Update Expo Go, or run `npx expo install expo@latest --fix` |
| An old QR code doesn't work | Start the server again and scan the **new** QR code |
| Red error screen in the app | Shake the phone and tap **Reload** |

## Demo script

A two-minute walkthrough that shows every feature:

1. **Aino (student):** tap *Open spots* → **Wednesday evening** ("Nobody yet!") → *Sign up*.
2. **Aino:** open **Thursday evening** → *Take over Sanna's spot*.
3. **Sofia (new volunteer):** open any evening shift → the button is locked: *Needs medication training*.
4. **Pekka (driver):** the app opens on *My shifts* → vet trip → *Open map* / *Call clinic*.
5. **Matti (retired):** large text is on, and his Tuesday shift is the first thing on screen.
6. **Leena (coordinator):** dashboard → open an empty shift → *Ask available volunteers*.

## Project structure

```
shelter-shifts-app/
├── App.tsx                        Navigation (tabs + detail), state, confirmation messages
├── index.ts                       Entry point
├── app.json                       Expo configuration
├── START-APP.bat                  Double-click starter for Windows
├── START-APP-TUNNEL.bat           Starter for networks that block the phone
├── src/
│   ├── data.ts                    Hard-coded volunteers, cats, shifts + statusFor() rule
│   ├── theme.ts                   Colours, shift types, spacing
│   ├── ui.tsx                     Scalable text, buttons, chips, avatars, cards
│   ├── ShiftCard.tsx              Shift card and status chip
│   ├── ProfileSheet.tsx           Settings: large text + persona switch
│   ├── AppContext.tsx             Shared app state
│   └── screens/
│       ├── ShiftsScreen.tsx       Screen 1
│       ├── ShiftDetailScreen.tsx  Screen 2
│       └── CatsScreen.tsx         Screen 3
└── docs/
    ├── DESIGN-DECISIONS.md        Kano, EARS requirements, decision table
    └── screenshots/
```

**One rule drives the UI.** `statusFor(shift, user)` in `src/data.ts` returns one of seven states: *mine, swap requested, take over, open, full, locked (medication)* or *locked (driver)*. The card's status chip and the detail screen's button both read this state, so the two screens never disagree.

**No native libraries.** The app uses only `expo` and `react-native`, so it runs straight in Expo Go without a development build.

## Design process

The app was designed with the course's four stages. The full justification is in the report (PDF) handed in on Moodle, and a summary is in [`docs/DESIGN-DECISIONS.md`](docs/DESIGN-DECISIONS.md).

| Stage | Sections | Main outputs |
|---|---|---|
| **Exploration** | 1 Ideation · 2 Personas and scenarios · 3 Kano analysis · 4 Function analysis · 5 Requirements (EARS) | 3 design principles, 5 personas, 5 scenarios, 14 features classified, 15 functions, 12 requirements |
| **Generation** | 6 Ideas and chosen concept · 7 The app and the decision table | 3 concepts compared (shift board won 24/25), the app, a decision table tracing every UI choice |
| **Evaluation** | 8 Evaluation | Cognitive walkthrough (8 tasks, all ≤ 3 taps) and Nielsen's 10 heuristics |
| **Communication** | 9 Reflection | Lessons learned and next steps |

**Design principles**
1. **One main action per screen.** Each shift has one big button whose label follows the situation.
2. **Information where the task happens.** Cat notes and vet details appear inside the shift.
3. **Prevent errors instead of fixing them.** Full shifts and untrained volunteers are stopped by the app.

## Limitations

- All data is **hard-coded** (10 volunteers, 8 cats, 18 shifts for 14–20 December 2026), as the assignment requires. Nothing is saved when the app closes.
- There is **no backend, login or real notifications**. *Ask available volunteers* only shows a message.
- The persona switch exists **for the demo only**.
- The app has not yet been tested with real volunteers.

## Credits

- Case and user research: *The case: Cat Shelter Shifts*, Savonia University of Applied Sciences, 2026.
- Built with [Expo](https://expo.dev) and [React Native](https://reactnative.dev).
- AI assistance: Claude (Anthropic) was used to help write the code and draft the documentation.

## License

[MIT](LICENSE) © 2026 Leslie Foncham Mbunda
