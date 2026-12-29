# Beans Buddy

A V60 pour-over coffee guide for home brewers. Set your dose, ratio and roast, press Start, and Beans Buddy tells you when to pour and to what weight, from bloom to drain. Afterwards it suggests one change for your next brew.

**[Open the app](https://evilmade.github.io/beans-buddy/)**

<p>
  <img src="docs/ready.jpg" width="250" alt="Set up: 15 g of coffee, 240 g of water, a medium roast and water at 93 °C, beside a coral V60 on a glass server">
  <img src="docs/brew.jpg" width="250" alt="Mid-brew on a blue screen: 1:24 on the timer, Pour to 168 g, and water streaming into the V60">
  <img src="docs/advice.jpg" width="250" alt="Advice on a yellow screen: Grind finer, 2 or 3 clicks, with pictures of this brew’s and the next brew’s grounds">
</p>

## Features

- **Works out the water for you** from your dose (8 to 40 g) and ratio (1:12 to 1:20).
- **Suggests a water temperature** from how dark the roast is.
- **Tells you when to pour**, with a countdown before each pour and an optional chime. The time and the target weight are the same size, and the screen turns blue while you pour.
- **Shows the ideal pour** as an animated V60 with coffee rising in the server.
- **Lets you pause, skip a step or start over** at any point in the brew.
- **Suggests one change after the brew**, such as a finer grind, from how long it took and how it tastes.
- **Installs on your Home Screen** and works offline after the first launch.
- **Keeps time when your phone locks**, and asks the screen to stay awake while you brew.
- **Needs no account.** Your recipe, the brew in progress and your last advice are saved only on your device.

## The recipe

Total water is the coffee dose multiplied by the ratio. The default is 15 g of coffee at 1:16, which makes 240 g of water.

| Phase | Time | Pour up to | At 15 g and 1:16 |
| --- | --- | --- | --- |
| Bloom | 0:00–0:45 | 2 × coffee weight | 30 g |
| Pour 1 | 0:45–1:15 | 40% of the water | 96 g |
| Pour 2 | 1:15–1:45 | 70% of the water | 168 g |
| Pour 3 | 1:45–2:15 | 100% of the water | 240 g |
| Drain | 2:15–3:00 | No pour | 240 g |

| Roast | Heat the water to |
| --- | --- |
| Light | 96 °C |
| Medium | 93 °C |
| Dark | 90 °C |

You need a kitchen or coffee scale. The app shows how much you should have poured, and it can't measure what you actually pour.

## Add it to your Home Screen

On a phone, tap **Add** in the invite on the first screen. On Android with Chrome, that opens the install prompt. On an iPhone, the app shows you what to tap. If you closed the invite, find it under **See all pours**, then **Add to Home Screen**.

The steps on an iPhone:

1. Open the [app](https://evilmade.github.io/beans-buddy/) in Safari.
2. On iOS 27, tap the menu icon at the left of the address bar, then **Share**. On iOS 26, tap ••• first. If Share is already on the bar, just tap it.
3. Choose **Add to Home Screen**. If it isn't there, tap **View More** or scroll down. Keep **Open as Web App** on, then tap **Add**.

The chime doesn't play while the phone is locked, and Safari doesn't let web apps vibrate for pour cues.

## Run it locally

There is nothing to install or build. Serve the folder with any web server, for example:

```sh
git clone https://github.com/evilmade/beans-buddy.git
cd beans-buddy
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

| File | What it does |
| --- | --- |
| `index.html` | The whole app: page, styles, drawing and brew logic |
| `manifest.json` | Name, icons and colours for the installed app |
| `sw.js` | Service worker that keeps the app working offline |
| `icon-*.png` | App icons |
| `fonts/` | Sofia Sans and Sofia Sans Extra Condensed, under the [SIL Open Font License](fonts/OFL.txt) |
| `docs/` | Screenshots for this page |

The site is hosted on GitHub Pages and updates when a change reaches `main`.

## Made by people who love coffee

Beans Buddy was imagined, tested, improved and approved by people who love brewing at home. AI is only the tool that helped turn their dream into a real app: Claude, an AI assistant, wrote the code and helped with the design.

The brew advice follows published guides:

- [Seattle Coffee Gear: how to dial in pour-over](https://www.seattlecoffeegear.com/blogs/learning-center/how-to-dial-in-pour-over)
- [Blue Bottle: dialing in the grind](https://blog.bluebottlecoffee.com/posts/dialing-in-the-grind)
- [Coffee Gear Hub: pour-over troubleshooting](https://www.coffeegearhub.com/pour-over-troubleshooting/)
- [Coffee Chronicler: stalling and choking](https://coffeechronicler.com/stalling-choking-pour-over/)
- [Complete Home Barista: pour-over problems](https://completehomebarista.com/problems/pour-over-failure/)

The number of grinder clicks and the water temperatures are starting points, because grinders and coffees differ.

## Feedback

Found a bug or have an idea? [Open an issue](https://github.com/evilmade/beans-buddy/issues).

## Copyright

© 2026 evilmade. All rights reserved. The code is public so you can see how the app works, but it isn't licensed for reuse.

The fonts in `fonts/` keep their own [SIL Open Font License](fonts/OFL.txt).
