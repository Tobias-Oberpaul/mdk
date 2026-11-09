const { join } = require('node:path');
require('@tobiasoberpaul/aip/hook').run(join(__dirname, '..', '..'), process.argv[2]);
