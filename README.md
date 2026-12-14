# 🐾 Cat Shelter Shifts APP

An Expo (React Native) app for scheduling volunteers at a small cat shelter (about 40 volunteers and 30 cats).
Built for the Savonia UX course case "Cat Shelter Shifts". All data is hard-coded and there is no backend.

## Screens (3)
<img width="720" height="1600" alt="catshelter1" src="https://github.com/user-attachments/assets/e15401fe-a88a-464a-87a0-a933827915f2" />
<img width="720" height="1600" alt="catshelter2" src="https://github.com/user-attachments/assets/9a80f4ff-acfe-4100-bd21-4205f52dabf3" />
<img width="720" height="1600" alt="catshelter3" src="https://github.com/user-attachments/assets/69b4d90b-6fb3-4ef0-87d1-31da0f026ede" />
<img width="720" height="1600" alt="cat4" src="https://github.com/user-attachments/assets/444848cd-694b-4f0c-a785-20bcbf14d0fa" />

| # | Screen | What it does |
|---|--------|--------------|
| 1 | **Shifts** (home) | Greeting, "Your next shift" card, a 7-day strip (red dot = open spots, green dot = your shift), filters *By day / Open spots / My shifts*, and a coordinator dashboard (open spots, swap requests, % filled). |
| 2 | **Shift details** | Requirements (💊 medication / 🚗 driver), vet-trip card (cat, carrier, clinic, address, map + call buttons), who's coming, notes on the cats, task list, and one main action button. |
| 3 | **Cats** | Searchable cat notes (Miro bites, Pätkä's medicine at 18:00, …) with filters. Medicine details are locked for untrained volunteers. |

The **"Aa ▾" button** at the top right opens Settings: turn **Large text** on or off, and *log in as* any of the five personas
(Coordinator Leena, Student Aino, Retired Matti, Driver Pekka, New volunteer Sofia) to show how the app adapts to each one.

## Quick start on Windows 10

1. Install **Node.js LTS** from https://nodejs.org and restart your laptop (once).
2. Install **Expo Go** on your phone (once).
3. Extract this zip, open the `shelter-shifts-app` folder and **double-click `START-APP.bat`**.
4. Scan the QR code with Expo Go (Android) or the Camera app (iPhone).

If your phone can't connect (for example on school Wi-Fi), close the window and double-click **`START-APP-TUNNEL.bat`** instead.

## How to run it from a terminal

**You need:** [Node.js 20 LTS or newer](https://nodejs.org) on your computer, and the **Expo Go** app on your phone (App Store / Google Play).

```bash
# 1. go into the project folder
cd shelter-shifts-app

# 2. install the dependencies (first time only)
npm install

# 3. start the dev server
npx expo start
```

4. A QR code appears in the terminal.
   - **Android:** open Expo Go → *Scan QR code*.
   - **iPhone:** open the normal Camera app, scan, and tap the banner to open it in Expo Go.
   - Your phone and computer must be on the **same Wi-Fi**. If the school network blocks it, run `npx expo start --tunnel` instead.
5. Or press **a** in the terminal to open an Android emulator, or **i** for the iOS simulator (macOS only).

> **"Project is incompatible with this version of Expo Go"?** This project uses Expo SDK 58. Update Expo Go from the store,
> or run `npx expo install expo@latest --fix` to move the project to the SDK your Expo Go supports.

### Optional: run in a web browser
```bash
npx expo install react-dom react-native-web @expo/metro-runtime
npx expo start --web
```

## Demo script (2 minutes, good for the evaluation section)

1. **Aino (student):** tap *Open spots* → open **Wednesday evening** ("Nobody yet!") → *Sign up*. The toast confirms it and the card turns green.
2. **Aino:** open Thursday evening, where Sanna needs a swap → *Take over Sanna's spot*. The swap never gets lost in a chat.
3. **Sofia (new volunteer):** open any evening shift → 🔒 *Needs medication training*. She cannot sign up by mistake.
4. **Pekka (driver):** opens straight to *My shifts* → Vet trip: cat, carrier, clinic, address, *Open map*, *Call clinic*.
5. **Matti (retired):** large text turns on automatically. His one Tuesday shift is the first thing he sees.
6. **Leena (coordinator):** dashboard shows 10 open spots → open an empty shift → *📣 Ask available volunteers*, so she has no evening phone calls.

## Project structure

```
App.tsx                      navigation (tabs + detail), state, toast
src/data.ts                  hard-coded volunteers, cats, shifts + the statusFor() rule
src/theme.ts                 colours, shift-type styles, insets
src/ui.tsx                   T (scalable text), Button, Chip, Avatar, Card
src/ShiftCard.tsx            shift list card + status chip
src/ProfileSheet.tsx         settings: large text + persona switch
src/screens/ShiftsScreen.tsx
src/screens/ShiftDetailScreen.tsx
src/screens/CatsScreen.tsx
docs/DESIGN-DECISIONS.md     decision table for the report
```

No extra native libraries are used (only `expo` and `react-native`), so it runs in Expo Go without a development build.

## Push to GitHub (for the hand-in link)

```bash
git init
git add .
git commit -m "Cat Shelter Shifts – Expo app"
git branch -M main
git remote add origin https://github.com/<your-username>/shelter-shifts-app.git
git push -u origin main
```
