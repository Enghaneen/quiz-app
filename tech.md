# Technical Requirements Document

This document translates the quiz app user stories into technical requirements.

---

## User Stories and Requirements

### 1. Display all questions at once
- All quiz questions must be visible on the screen together.
- Users can scroll and answer in any order without restrictions.
- No pagination or "next/previous" navigation is needed.

### 2. Multiple choice / true-false answers
- Each question must render multiple or single answer options.
- Options should be selectable via radio buttons.


### 3. Reset button
- A "Reset" button must clear all selected answers.
- Reset must also clear saved answers from `localStorage`.
- After reset, the quiz should look as if it was freshly loaded.

### 4. Submit button
- A "Submit" button must calculate the final score.
- Once clicked:
  - The score should be displayed as a percentage.
  - A pass/fail message should appear, based on the threshold.

### 5. Show final score
- The score is shown as `correct answers / total questions`.
- Percentage format should also be displayed, rounded to two decimals.

### 6. Pass/Fail indicator
- The quiz must define a passing threshold (70%).
- If the score is greater than or equal to 70%, show "Passed".
- Otherwise, show "Failed".

### 7. Save answers during refresh
- User-selected answers must be stored in `localStorage`.
- On page reload, previously selected answers must remain checked.
- This storage should only persist until the quiz is submitted.

### 8. Start fresh after submit
- After the quiz is submitted:
  - All answers should be cleared from the UI.
  - Saved answers in `localStorage` must be removed.
- On refresh after submit, the quiz must start empty with no selections.

---

## Technical Notes

- **Frontend**: HTML, CSS, and JavaScript (OOP with ES6 classes).
- **State management**: handled within a `Quiz` class.
- **Persistence**: `localStorage` for temporary saving of answers.
- **Events**:
  - `click` for Reset and Submit buttons.
  - `change` on each answer option to save state.
- **Result display**: an element that shows both score and pass/fail status.