const fs = require('fs');

const text = fs.readFileSync('/Users/victormsosa/.gemini/antigravity/brain/26ea5b03-8460-446c-b599-31e5b311371e/.system_generated/steps/133/content.md', 'utf8');

// The markdown has lines, some start with `-  ` followed by category name.
// Then `X services`
// Then service names, then `$PRICE  DURATION`, then `Book`

const lines = text.split('\n');

const categories = [];
let currentCategory = null;
let currentService = null;

for (let i = 0; i < lines.length; i++) {
  const line = lines[i].trim();
  
  if (lines[i].startsWith('-  ') || lines[i] === '-  ') {
    // next line is category
    if (i + 1 < lines.length) {
        let catName = lines[i+1].trim();
        if(!catName) catName = lines[i+1]?.trim() || lines[i+2]?.trim() || "";
        
        if (catName && !catName.includes("services")) {
            currentCategory = { name: catName, items: [] };
            categories.push(currentCategory);
        }
    }
  } else if (line.includes('services') && parseInt(line) > 0) {
    // ignore
  } else if (line === 'Book') {
     // A service just resolved! The previous line was price/duration, the line before that was name!
     let priceLine = lines[i-1].trim();
     let nameLine = lines[i-2].trim();
     
     // Sometimes there are empty lines
     let nameOffset = 2;
     while(!nameLine && nameOffset < 5) {
        nameOffset++;
        nameLine = lines[i-nameOffset].trim();
     }
     if (nameLine.includes('Book') || nameLine.includes('services')) {
        continue;
     }
     
     const priceMatch = priceLine.match(/(\$[\d,\.]+|Free|Varies)/);
     const price = priceMatch ? priceMatch[1] : '';
     let duration = priceLine.replace(price, '').trim();
     
     if(currentCategory && nameLine && price) {
        // avoid duplicates
        if (!currentCategory.items.find(it => it.name === nameLine)) {
            currentCategory.items.push({ name: nameLine, price, duration });
        }
     }
  }
}

// Ensure there is at least something
if (categories.length === 0) {
    console.log("No categories found");
}

let tsOutput = 'export const fullMenu = [\n';
for (const cat of categories) {
    if (cat.items.length === 0) continue;
    tsOutput += `  {\n    category: ${JSON.stringify(cat.name)},\n    items: [\n`;
    for (const item of cat.items) {
        tsOutput += `      { name: ${JSON.stringify(item.name)}, price: ${JSON.stringify(item.price)}, duration: ${JSON.stringify(item.duration)} },\n`;
    }
    tsOutput += `    ]\n  },\n`;
}
tsOutput += '];\n';

fs.writeFileSync('/tmp/menu_output.ts', tsOutput);
console.log("Done parsing");
