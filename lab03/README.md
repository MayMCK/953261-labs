# 953261 Lab 3 — Kad Café Online Menu (fetch + DOM)

| | |
|---|---|
| **Name** | _May Chan Ko_ |
| **Nickname** | _Mika_ |
| **Student ID** | _692115506_ |
| **Section** | 701 |

## How to run

```bash
cd lab03
npm run warmup   # Part B
npm test         # Part C (and Task 8)
npm start        # Part D — open http://localhost:3000   (stop with Ctrl + C)
npm run slow     # the API waits 2 s → you should see "Loading menu…"
npm run broken   # the API returns 500 → you should see your error message
```

## Screenshot

_Add a screenshot of your page with the weather line: save it as `screenshot.png` in lab03 and it shows here._

![My Kad Café page](./screenshot.png)

## What I learned today

_Write 2–3 sentences in your own words: why does `fetch` need `await` twice? What does your page show while it waits, and when it fails?_
    Fetch has two awaits: one for getting the response, and another for the data (res.json())
    The page should show the loading screen while it waits, and show the corresponding error message when it fails.
## AI-use statement

_Did you use an AI tool in this lab? If yes, which one and for what. If no, write "No AI tools used."_
    Yes, I used AI to figure out why Task 8 and TODO 4 and 5 weren't working (Github Copilot)
