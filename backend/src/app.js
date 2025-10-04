require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const routes = require('./routes');

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.get('/health', (_req, res) => {
	res.json({ status: 'ok' });
});

app.get('/api/test', (_req, res) => {
	res.json({ message: 'API is working', timestamp: new Date().toISOString() });
});

// Add request logging for debugging
app.use((req, res, next) => {
	console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
	next();
});

app.use('/api', routes);

// Fallback
app.use((req, res) => {
	res.status(404).json({ error: 'Not found', path: req.path });
});

// Error handler
// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
	console.error(err);
	res.status(500).json({ error: 'Internal server error' });
});

if (require.main === module) {
	const port = process.env.PORT || 3001;
	app.listen(port, () => console.log(`API listening on http://localhost:${port}`));
}

module.exports = app;
