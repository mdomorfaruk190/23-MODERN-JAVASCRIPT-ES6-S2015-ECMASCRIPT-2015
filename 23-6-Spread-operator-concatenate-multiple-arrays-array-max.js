/**
 * (...) this three dot means spread operator
 * .concat() is used to merge two array. it return the merged array
 * @type {number[]}
 */
const ages = [11, 14, 16, 13, 17];
const ages2 = [15, 16, 12];
const ages3 = [22, 24, 34, 43];
const allAges = ages.concat(ages2).concat([5]).concat(ages3);
const allAges2 = [...ages, ...ages2, ...ages3]
// console.log(allAges2);

const  business = 650;
const minister = 520;
const sochib = 330;

// const maximum = Math.max(business, minister, sochib);

// find the max number in array
const takaPoisa = [560, 342, 790];
const maximum = Math.max(...takaPoisa);
console.log(maximum);
