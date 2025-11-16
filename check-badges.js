const fs = require('fs');
const path = require('path');

const badgesDir = 'public/images/badges';
const dataFile = 'src/data/tvShowBadges.ts';

const badges = fs.readdirSync(badgesDir);
const data = fs.readFileSync(dataFile, 'utf8');

const paths = [];
const matches = data.matchAll(/svgPath: '\/images\/badges\/([^']+)'/g);
for (const match of matches) {
  paths.push(match[1]);
}

const missing = badges.filter(b => !paths.includes(b));
const extra = paths.filter(p => !badges.includes(p));

console.log('Total badges in folder:', badges.length);
console.log('Total badges in data:', paths.length);
console.log('\nMissing in data (not used):', missing.length > 0 ? missing : 'None');
console.log('\nExtra in data (file not found):', extra.length > 0 ? extra : 'None');


