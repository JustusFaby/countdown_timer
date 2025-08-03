# Countdown Timer Project

## Overview
This is a simple countdown timer web application that allows users to set a target date and time to count down to. The timer displays the remaining days, hours, minutes, and seconds until the target time is reached.

## Features
- **Set Target Date and Time:** Users can input a specific date and time to start the countdown.
- **Start, Stop, and Reset Timer:** Buttons to control the countdown timer.
- **Time's Up Alert:** When the countdown reaches zero, a beep sound plays in a loop and the timer display flashes to alert the user.
- **Timer History:** The last 10 timers set by the user are saved and displayed with their target time and duration. History is stored in the browser's localStorage.
- **Clear History:** Users can clear the saved timer history.
- **Dark Mode:** A toggle button allows switching between light and dark modes. The selected mode is saved in localStorage and persists across sessions.

## How It Works
1. Enter a target date and time using the input fields.
2. Click the "Start Timer" button to begin the countdown.
3. The timer will update every second, showing the remaining time.
4. When the countdown reaches zero:
   - The timer stops.
   - A beep sound plays repeatedly.
   - The timer display flashes.
   - An alert notifies that the time is up.
5. Use the "Stop Timer" button to pause the countdown.
6. Use the "Reset Timer" button to reset the countdown display to zero and stop any alerts.
7. The timer history section shows the last 10 timers set, including their target date/time and duration.
8. Use the "Clear History" button to remove all saved timers from history.
9. Use the "Switch to dark mode" button to toggle between light and dark themes.

## Technologies Used
- HTML for the structure.
- CSS for styling and dark mode.
- JavaScript for timer logic, history management, sound alerts, and UI interactions.

## Additional Notes
- The beep sound file (`beep-beep-6151.mp3`) is used for the alert when time is up.
- The timer history and dark mode preferences are saved in the browser's localStorage to persist between sessions.

## How to Run
Open the `index.html` file in any modern web browser to use the countdown timer.
