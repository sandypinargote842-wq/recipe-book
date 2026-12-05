# Recipe Book

A recipe collection in plain HTML, CSS and JavaScript. No build step, no backend — just open `index.html` in a browser.

## Features

- **13 recipes** from Chinese and Western kitchens, with full ingredients and step-by-step instructions
- Filter by cuisine (Chinese / Western), difficulty (Easy / Medium / Hard) and cooking time
- Keyword search across recipe names, descriptions and ingredients
- Click any recipe for a detailed view with ingredients and steps
- **Favorites**: star the recipes you love — saved in the browser with **localStorage**
- Recipe data lives in a separate `data.js`, so adding a recipe is just adding one object

## Usage

Open `index.html` directly, or serve it locally:

```bash
python3 -m http.server
```

Then visit http://localhost:8000

## Adding a recipe

Edit `data.js` and add an object to the `RECIPES` array:

```js
{
  id: 14,
  name: "Your Recipe",
  emoji: "🍳",
  category: "Western",
  difficulty: "Easy",
  time: 20,
  servings: 2,
  description: "Short description.",
  ingredients: ["..."],
  steps: ["..."]
}
```

## License

MIT — see [LICENSE](LICENSE).
