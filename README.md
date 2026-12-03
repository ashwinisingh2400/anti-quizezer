# Web Dev I Lab Assignment 4: Anti Quizzer – A Quiz Game

A simple, interactive JavaScript quiz game that executes using standard browser input/output (`prompt()` and `alert()`). This project satisfies all specifications outlined in **Lab Assignment 4**.

---

## 📌 Project Overview
- **Game Name:** Anti Quizzer
- **Platform:** Browser Console / Window dialogs
- **Core Concepts Practiced:**
  - Objects and Arrays (`quizQuestions`)
  - Functions (`runQuiz()`)
  - Loops (`for` loop iteration)
  - String normalization (`toLowerCase()`, `trim()`)
  - Conditional statements (`if-else`)
  - State management (`score` counter)
  - Browser dialogs (`prompt()`, `alert()`)

---

## 🚀 How to Run the Quiz

### Option 1: Using the Browser Console (As specified in the lab)
1. Open any web browser (Chrome, Edge, Firefox).
2. Open Developer Tools by pressing **F12** (or **Ctrl + Shift + I** / **Cmd + Option + I**).
3. Switch to the **Console** tab.
4. Copy all contents of `quiz.js`, paste them into the console, and press **Enter**.
5. The quiz will begin automatically!

### Option 2: Running via `index.html`
1. Double-click `index.html` to open it in your browser.
2. Choose **"Start Interactive Quiz"** for the visual UI or **"Run Console / Prompt Mode"** for standard prompt dialogs.
3. Complete the quiz and view your score.

### Option 3: https://antiquize.vercel.app/ website link
---

## 📋 Features & Implementation Details

1. **`quizQuestions` Array:**
   Contains 6 predefined question/answer objects covering core JavaScript topics (HTML, variables, methods, comments, dialogs, data types).
2. **`runQuiz()` Function:**
   Encapsulates all quiz logic cleanly for reusability.
3. **Score Tracking:**
   Tracks the number of correct responses, starting from `0`.
4. **Input Normalization:**
   Uses `.trim()` to strip accidental leading/trailing spaces and `.toLowerCase()` to allow case-insensitive answers (e.g., `"LET"`, `" let "`, and `"let"` are all recognized as correct).
5. **Immediate Feedback:**
   Alerts the user immediately whether their answer was correct or incorrect, revealing the right answer if missed.
   Handles prompt cancellation gracefully if a user presses "Cancel".
6. **Final Score & Summary:**
   Displays the final score out of total questions with a percentage and custom performance feedback message.

---

## 🤖 AI Usage & Assistance

AI was utilized ethically throughout the development of this project for:
- **Concept Learning:** Understanding core JavaScript fundamentals including arrays of objects, `for` loops, conditionals, and string manipulation methods.
- **Debugging & Guidance:** Step-by-step assistance in testing browser console execution and debugging input normalization edge cases.
- **Frontend Development:** Designing and generating the interactive `index.html`, `style.css`, and `app.js` files to create a modern web UI experience alongside the required console-based quiz.
