const sequenceRepeat = require('./sequenceRepeat');
const wheresWaldo = require('./wheresWaldo');
const colorFlood = require('./colorFlood');
const flashMemory = require('./flashMemory');
const spotDifference = require('./spotDifference');
const memoryMatch = require('./memoryMatch');

// Register all minigames here
module.exports = {
  'sequence-repeat': sequenceRepeat,
  'wheres-waldo': wheresWaldo,
  'color-flood': colorFlood,
  'flash-memory': flashMemory,
  'spot-difference': spotDifference,
  'memory-match': memoryMatch
};
