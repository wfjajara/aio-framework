#!/usr/bin/env node
'use strict';

const { run } = require('../.aiox-core/core/github-audit/cli');

run(process.argv.slice(2))
  .then((code) => {
    process.exit(typeof code === 'number' ? code : 0);
  })
  .catch((err) => {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  });
