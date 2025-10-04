const { Router } = require('express');
const crawl = require('./crawl');
const generate = require('./generate');
const run = require('./run');
const results = require('./results');

const router = Router();

router.use('/crawl', crawl);
router.use('/generate', generate);
router.use('/run', run);
router.use('/results', results);

module.exports = router;
