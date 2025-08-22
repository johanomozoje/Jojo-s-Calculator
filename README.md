Jojo's Calculator App

A small web calculator that lets you add, subtract, multiply, and divide numbers.  
It shows what you press on the screen and gives the answer when you hit the bottons.

## This is what it can do
- Type the numbers 0 to 10
- Add (+), Subtract (−), Multiply (×), Divide (÷)
- Use decimal point (.)
- Clear everything (AC) and delete last number (CE)
- Show the result (=)

## How to run it
1. Download or clone this project.
2. Open `index.html` in your web browser.
3. Click the buttons to calculate.

## Technologies used (what and why)

- **HTML** — the structure of the page (buttons, screen, layout).
- **Tailwind CSS** — makes it look nice (colors, spacing, sizes), it styles the buttons and layout.
- **JavaScript** — the brain that listens for button clicks and does the math, I used event listeners to read button presses and update the screen.
- **Git** — keeps track of changes to the project on my computer.
- **GitHub** — the online place where the code lives so i can share it.

## How it works (short explanation)
- When i click a button, JavaScript catches the click.
- It stores the numbers and the chosen operation (+, −, ×, ÷).
- When i press `=`, it calculates and shows the answer on the screen.
- `AC` clears everything; `CE` removes the last character.

## Folder contents
- `index.html` — page structure
- `tailwind.css` — styles
- `script.js` — interactions
