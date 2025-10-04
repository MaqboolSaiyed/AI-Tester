const { Router } = require('express');
const { v4: uuid } = require('uuid');

const router = Router();

const runs = new Map();

router.post('/', async (req, res) => {
	const { cases = [], url } = req.body || {};
	if (!url || !Array.isArray(cases)) return res.status(400).json({ error: 'url and cases[] are required' });
	const jobId = uuid();
	runs.set(jobId, { status: 'running', url, total: cases.length, results: [] });
	// Simulate async run
	let i = 0;
	const timer = setInterval(() => {
		const cur = runs.get(jobId);
		if (!cur) return clearInterval(timer);
		if (i >= cases.length) {
			cur.status = 'done';
			return clearInterval(timer);
		}
		const passed = Math.random() > 0.15;
		cur.results.push({ title: cases[i].title || `Case ${i+1}`, status: passed ? 'pass' : 'fail' });
		i++;
		runs.set(jobId, cur);
	}, 500);
	res.json({ jobId });
});

router.get('/:jobId', (req, res) => {
	const run = runs.get(req.params.jobId);
	if (!run) return res.status(404).json({ error: 'run not found' });
	res.json(run);
});

module.exports = router;
