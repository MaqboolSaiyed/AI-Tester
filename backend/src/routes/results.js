const { Router } = require('express');

const router = Router();

router.get('/:jobId', (req, res) => {
	// In this stub, results are returned via /run/:jobId already.
	// This endpoint can aggregate and attach artifacts when implemented.
	res.json({ jobId: req.params.jobId, note: 'Use /api/run/:jobId to fetch live results in this stub.' });
});

module.exports = router;
