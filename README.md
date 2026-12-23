# Countdown

Countdown is a browser-based practice game inspired by the letters and numbers rounds of the TV show. It is a static app with no build step or server-side dependencies.

## Features

- **Letters:** Choose nine vowel or consonant tiles, enter a word, and check it against the available letters and the built-in word list.
- **Numbers:** Choose six small or large numbers, generate a target, and get an exact or closest-possible arithmetic solution.
- **Conundrum:** Solve a shuffled nine-letter word and reveal the answer if needed.
- **30-second timers:** Start an independent timer for each round. The sound can be enabled separately.
- **Scoring:** Edit two contestant names and adjust each player's score with `-1` or `+1` controls. Scores cannot go below zero.
- **Round and sound controls:** Advance or reset the game and toggle optional mechanical-style clock sounds.

## Run locally

Open `index.html` directly in a modern browser:

```text
Countdown/index.html
```

For a simple local server, run this from the project folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

You can also use any static server, for example:

```bash
npx serve .
```

## Controls

### Letters

1. Use **+ Vowel** and **+ Consonant** until nine tiles are selected.
2. Enter a word and select **Check word** or press Enter.
3. Use **Find best word** to search the built-in word list.
4. Use **Start 30 sec** to run the timer.
5. **Clear** resets the letter board and result.

The checker requires all nine tiles, every entered letter to come from the board, and the word to appear in the game's built-in list.

### Numbers

1. Use **+ Small** or **+ Large** until six tiles are selected. The board allows up to four large numbers.
2. A target is generated automatically after the sixth number is selected. **Generate target** produces another target when six numbers are present.
3. Use **Solve numbers** to search for an exact solution or the closest result using addition, subtraction, multiplication, and division.
4. Use **Start 30 sec** to run the timer.
5. **Clear** resets the number board and target.

### Conundrum

1. Read the shuffled nine-letter board.
2. Enter a word and select **Check answer** or press Enter.
3. Use **Reveal answer** to show the word.
4. Use **Start 30 sec** to run the timer.

The Conundrum checker reports "Correct! 1 point." in feedback but does not automatically change either player's score.

### Game and sound

- **Next round** increments the round number and generates a fresh numbers set and Conundrum.
- **Reset game** restores round `1`, resets both scores and names, and generates fresh rounds.
- The name fields support up to 18 characters.
- **Music** toggles Web Audio clock ticks and the end-of-timer tone. Browsers may require a user gesture before sound starts.

## Known behavior

- This app uses embedded JavaScript word and Conundrum lists; it does not call an online API.
- Scores, names, and round settings are held in memory and reset on page reload.
- Letter and word validation uses only the bundled word list, so valid external words may be rejected.
- Numbers are selected and targets are randomized. Target generation prefers a reachable value from `101` to `999`, then falls back to a random value in that range.
- Starting a timer replaces the previous timer for that round. Timer controls do not prevent the answer fields or solver buttons from being used.
- The timer's optional tick sound requires Web Audio support and the **Music** toggle to be enabled.
- The page includes a Google Fonts import, but it has local font fallbacks and remains usable when offline.
