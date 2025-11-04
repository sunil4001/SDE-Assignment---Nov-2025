# Merge Time Ranges - SDE Assignment

This NodeJS module merges overlapping or close time ranges within a given threshold.
Implements the `mergeTimeRanges` function as per assignment requirements.


Few Example Input / Output
Example 1

const module = require('./my-module.js')
const ranges = [
  [1000, 2000],
  [2500, 4000],
  [3900, 4100],
  [8000, 9000],
  [9050, 9500]
];
const threshold = 200;

console.log(module.mergeTimeRanges(ranges, threshold));
Output:
[
  [1000, 2000],
  [2500, 4100],
  [8000, 9500]
]




Example 2

const module = require('./my-module.js')
const ranges = [
  [0, 10],
  [15, 20],
  [25, 30]
];
const threshold = 4;

console.log(module.mergeTimeRanges(ranges, threshold));
Output:
[
  [0, 10],
  [15, 20],
  [25, 30]
]



Example 3

const module = require('./my-module.js')
const ranges = [
  [0, 10],
  [12, 15],
  [17, 25],
  [27, 35]
];
const threshold = 3;

console.log(module.mergeTimeRanges(ranges, threshold));
Output:
[
  [0, 35]
]
