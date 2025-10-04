const { Router } = require('express');

const router = Router();

const { generateTestCasesWithGemini } = require('../services/geminiClient');

router.post('/', async (req, res) => {
	const { url, description, summary } = req.body || {};
	if (!url || !description) return res.status(400).json({ error: 'url and description are required' });
	try {
		const data = await generateTestCasesWithGemini({ url, description, summary });
		res.json(data);
	} catch (e) {
		console.error(e);
		res.status(500).json({ error: 'generation failed' });
	}
});

module.exports = router;
