const fs = require('fs');
const menu = JSON.parse(fs.readFileSync('src/data/menu.json'));
const items = new Set();
['breakfast', 'lunch', 'drinks'].forEach(t => {
  if (menu[t]) {
    menu[t].forEach(c => {
      c.items.forEach(i => items.add(i.name));
    });
  }
});
const images = fs.readFileSync('src/data/menuImages.ts', 'utf8');
const missing = [...items].filter(i => !images.includes(`"${i}":`));
console.log(JSON.stringify(missing, null, 2));
