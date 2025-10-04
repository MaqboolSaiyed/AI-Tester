const { Router } = require('express');
const { v4: uuid } = require('uuid');

const router = Router();

// In-memory store (ephemeral; fine for dev)
const jobs = new Map();

router.post('/', async (req, res) => {
	const { url } = req.body || {};
	if (!url) return res.status(400).json({ error: 'url is required' });
	const jobId = uuid();
	jobs.set(jobId, { status: 'queued', url });
	// Simulate async crawl
	setTimeout(() => {
		jobs.set(jobId, {
			status: 'done',
			url,
			pages: [url],
			summary: `Crawled ${url}. Extracted basic metadata and links.`,
			links: []
		});
	}, 1500);
	res.json({ jobId });
});

router.get('/:jobId', (req, res) => {
	const item = jobs.get(req.params.jobId);
	if (!item) return res.status(404).json({ error: 'job not found' });
	res.json(item);
});

module.exports = router;
