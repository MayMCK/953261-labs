# 953261 Lab 4 — Kad Café Server (Node.js + Express 5)

| | |
|---|---|
| **Name** | _May Chan Ko_ |
| **Nickname** | _Mika_ |
| **Student ID** | _692115506_ |
| **Section** | 701 |

## How to run

```bash
cd lab04
npm install      # once, after git clone: downloads Express into node_modules
npm run warmup   # Part B
npm test         # Part C (and Task 8)
npm start        # http://localhost:3000   (stop with Ctrl + C)
```

## My API

| Request | Answer |
|`GET /api/hello`|200, welcome message|
| `GET /api/shop` | 200, the shop |
| `GET /api/menu`| 200, the menu|
| `GET /api/menu/F01` | 200, one item |
| `POST /api/orders`| 201, the new order|
| `GET /api/orders`| 200, array o all orders|
| `GET /api`| 404, invalid address error|

## Screenshot

_Order two items on your page and take a screenshot: save it as `screenshot.png` in lab04 and it shows here._

![My Kad Café order page](screenshot.png)

## What I learned today

_Write 2–3 sentences in your own words: what is the difference between 400 and 404? Why are your orders gone after a restart?
- The difference is that 400 tells us that the item does not exist. 
- However, 404 tells us that the address of the page does not exist._ 

## AI-use statement

_Did you use an AI tool in this lab? If yes, which one and for what. If no, write "No AI tools used."
- I used Gemini to explain certain code that I wasn't familiar with that was apparently necessary to the lab (.findIndex method), and to explain the logic behind server routing and the relevant javascript.
- I also used it to debug Task 5 when it kept not working (I entered the wrong address)
_
