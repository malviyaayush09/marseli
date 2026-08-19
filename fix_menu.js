const fs = require('fs');

const menuPath = 'src/data/menu.json';
const menu = JSON.parse(fs.readFileSync(menuPath, 'utf8'));

const breakfast = menu.breakfast;
const lunch = menu.lunch;

// Extract categories from breakfast
const smoothieBowls = breakfast.find(c => c.category === 'Smoothie Bowls');
const tartines = breakfast.find(c => c.category === 'Tartines');
const bagels = breakfast.find(c => c.category === 'Bagels');
const croissants = breakfast.find(c => c.category === 'Croissants');

const eggsAndCroissants = breakfast.find(c => c.category === 'Eggs & Croissants');
// Create a filtered Eggs & Croissants for Lunch
const lunchEggsAndCroissants = {
  category: 'Eggs & Croissants',
  subtitle: eggsAndCroissants.subtitle,
  items: eggsAndCroissants.items.filter(i => 
    i.name === 'Chicken Ham Cheese Croissant Melt' || 
    i.name === 'Mushroom Cheese Croissant Melt'
  )
};

// Remove Croissants from breakfast
menu.breakfast = breakfast.filter(c => c.category !== 'Croissants');

// Build the new lunch array in the order of the Lunch PDF
// PDF Order: Smoothie Bowls, Tartines, Eggs & Croissants, Croissants, Soups, Starters, Quesadillas, Bagels, Toasties, Paninis, etc.
const newLunch = [];

newLunch.push(smoothieBowls);
newLunch.push(tartines);
newLunch.push(lunchEggsAndCroissants);
newLunch.push(croissants);

// Add everything else from existing lunch, but insert Bagels after Quesadillas
for (const cat of lunch) {
  newLunch.push(cat);
  if (cat.category === 'Quesadillas') {
    newLunch.push(bagels);
  }
}

menu.lunch = newLunch;

fs.writeFileSync(menuPath, JSON.stringify(menu, null, 2));
console.log('Successfully updated menu.json');
