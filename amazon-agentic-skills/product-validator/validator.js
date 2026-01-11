#!/usr/bin/env node
const argv = process.argv.slice(2);
function parseArgs(args) {
  const out = {};
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a.startsWith('--')) {
      const key = a.slice(2);
      const val = args[i+1];
      out[key] = val;
      i++;
    }
  }
  return out;
}

function usage() {
  console.log('Usage: node validator.js --price <num> --reviews <num> --rating <num> --bsr <num> --category <text>');
  process.exit(1);
}

const args = parseArgs(argv);
if (!args.price || !args.reviews || !args.rating || !args.bsr || !args.category) usage();

const price = Number(args.price);
const reviews = Number(args.reviews);
const rating = Number(args.rating);
const bsr = Number(args.bsr);
const category = args.category;

const results = [];

// Rule: Price between $15–$40 (pass if between inclusive)
const pricePass = price >= 15 && price <= 40;
results.push({name: 'Price between $15–$40', pass: pricePass, value: price});

// Rule: Reviews under 300 (pass if reviews < 300)
const reviewsPass = reviews < 300;
results.push({name: 'Reviews under 300', pass: reviewsPass, value: reviews});

// Rule: Rating 4.3 or below (pass if rating <= 4.3)
const ratingPass = rating <= 4.3;
results.push({name: 'Rating 4.3 or below', pass: ratingPass, value: rating});

// Rule: BSR under 100,000 (pass if bsr < 100000)
const bsrPass = bsr < 100000;
results.push({name: 'BSR under 100,000', pass: bsrPass, value: bsr});

const failed = results.filter(r => !r.pass);

const decision = failed.length >= 3 ? 'REJECT' : 'LAUNCH';

console.log('Final Decision: ' + decision);
console.log('Reasons:');
results.forEach(r => {
  console.log(`- ${r.name}: ${r.pass ? 'PASS' : 'FAIL'} (value: ${r.value})`);
});

if (failed.length > 0) {
  console.log('\nFailed rules:');
  failed.forEach(r => console.log(`- ${r.name}`));
}

process.exit(0);
