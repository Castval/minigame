const sequenceRepeat = require('./sequenceRepeat');
const wheresWaldo = require('./wheresWaldo');
const colorFlood = require('./colorFlood');

// Register all minigames here
module.exports = {
  'sequence-repeat': sequenceRepeat,
  'wheres-waldo': wheresWaldo,
  'color-flood': colorFlood
};
