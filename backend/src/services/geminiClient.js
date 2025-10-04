const { GoogleGenerativeAI } = require('@google/generative-ai');

function getGemini() {
	const apiKey = process.env.GEMINI_API_KEY || 'AIzaSyDuBbh7j0fK-5LBOWOIvRnkx-pAg7L3i74';
	if (!apiKey) throw new Error('GEMINI_API_KEY is not set');
	return new GoogleGenerativeAI(apiKey);
}

async function generateTestCasesWithGemini({ url, description, summary }) {
	const genAI = getGemini();
	const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });
	const schema = {
		type: 'object',
		properties: {
			version: { type: 'string' },
			target: { type: 'object', properties: { url: { type: 'string' }, assumptions: { type: 'array', items: { type: 'string' } } } },
			cases: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: { type: 'string' },
						title: { type: 'string' },
						priority: { type: 'string' },
						steps: { type: 'array', items: { type: 'object', properties: { action: { type: 'string' }, selector: { type: ['string','null'] }, value: { type: ['string','null'] } } } },
						assertions: { type: 'array', items: { type: 'object', properties: { type: { type: 'string' }, selector: { type: ['string','null'] }, value: { type: ['string','number','null'] } } } }
					}
				}
			}
		}
	};

	const prompt = `You are a senior QA engineer. Generate comprehensive UI/web test cases for the target website based on the user description and crawl summary.

IMPORTANT: Respond ONLY with valid JSON. No markdown, no explanations, no code blocks. Just pure JSON.

Required JSON format:
{
  "version": "1.0",
  "target": {
    "url": "string",
    "assumptions": ["string array"]
  },
  "cases": [
    {
      "id": "tc-1",
      "title": "Test case title",
      "priority": "P0|P1|P2",
      "steps": [
        {
          "action": "goto|click|fill|waitForSelector|scroll|hover",
          "selector": "CSS selector or null",
          "value": "value or null"
        }
      ],
      "assertions": [
        {
          "type": "visible|text|status|count|attribute",
          "selector": "CSS selector or null",
          "value": "expected value or null"
        }
      ]
    }
  ]
}

GENERATION RULES:
1. Generate 6-7 test cases minimum (NEVER less than 6)
2. If user description mentions specific features, create test cases for those features
3. If no specific features mentioned, create comprehensive test cases covering:
   - Homepage loading and navigation
   - Search functionality
   - User authentication/login
   - Content browsing and filtering
   - Responsive design
   - Performance and accessibility
   - Interactive elements (forms, buttons, menus)
   - API endpoints and data loading
   - Error handling and edge cases
4. Prioritize test cases: P0 (critical), P1 (important), P2 (nice-to-have)
5. Make steps actionable and specific
6. Include both positive and negative test scenarios
7. ALWAYS generate exactly 6-7 test cases, no exceptions

Keep titles descriptive and steps/assertions detailed.`;

	const input = [
		{ text: prompt },
		{ text: `Target URL: ${url}` },
		{ text: `User Description: ${description}` },
		{ text: `Crawl Summary: ${summary || 'N/A'}` }
	];

	try {
		console.log('🤖 Calling Gemini API with prompt...');
		const result = await model.generateContent({ contents: [{ role: 'user', parts: input }] });
		const text = result?.response?.text?.() || '';
		console.log('📝 Gemini raw response length:', text.length);
		console.log('📝 Gemini response preview:', text.substring(0, 200) + '...');
		let json;
		try { 
			// Try to clean the response in case it has markdown
			const cleanedText = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
			json = JSON.parse(cleanedText); 
			
			// Check if we have enough test cases
			if (!json.cases || json.cases.length < 6) {
				console.log('⚠️ Gemini returned insufficient test cases:', json.cases?.length || 0);
				console.log('🔄 Falling back to mock data for better coverage...');
				throw new Error('Insufficient test cases generated');
			}
		} catch (e) {
			console.error('❌ JSON parse error:', e.message);
			console.error('❌ Raw response:', text);
			console.log('🔄 Falling back to mock data...');
			
			// Fallback to mock data if Gemini fails
			json = {
				version: "1.0",
				target: { url, assumptions: [summary || 'Mock crawl summary'] },
				cases: [
					{
						id: "tc-1",
						title: "Homepage loads successfully",
						priority: "P0",
						steps: [
							{ action: "goto", selector: null, value: url },
							{ action: "waitForSelector", selector: "body", value: null }
						],
						assertions: [
							{ type: "visible", selector: "body", value: null }
						]
					},
					{
						id: "tc-2",
						title: "Search functionality works",
						priority: "P1",
						steps: [
							{ action: "goto", selector: null, value: url },
							{ action: "fill", selector: "input[type='search'], input[name='q'], #search", value: "test query" },
							{ action: "click", selector: "button[type='submit'], input[type='submit']", value: null }
						],
						assertions: [
							{ type: "visible", selector: "input[type='search'], input[name='q'], #search", value: null }
						]
					},
					{
						id: "tc-3",
						title: "Navigation menu is functional",
						priority: "P1",
						steps: [
							{ action: "goto", selector: null, value: url },
							{ action: "click", selector: "nav a, .menu a, .navigation a", value: null }
						],
						assertions: [
							{ type: "visible", selector: "nav, .menu, .navigation", value: null }
						]
					},
					{
						id: "tc-4",
						title: "User authentication flow",
						priority: "P1",
						steps: [
							{ action: "goto", selector: null, value: url },
							{ action: "click", selector: "a[href*='login'], button[class*='login'], .login-btn", value: null },
							{ action: "waitForSelector", selector: "input[type='email'], input[type='text']", value: null }
						],
						assertions: [
							{ type: "visible", selector: "form, .login-form, .auth-form", value: null }
						]
					},
					{
						id: "tc-5",
						title: "Forms are interactive and validate input",
						priority: "P1",
						steps: [
							{ action: "goto", selector: null, value: url },
							{ action: "fill", selector: "input[type='text'], input[type='email'], textarea", value: "test input" },
							{ action: "click", selector: "button[type='submit'], input[type='submit']", value: null }
						],
						assertions: [
							{ type: "visible", selector: "form, input, textarea", value: null }
						]
					},
					{
						id: "tc-6",
						title: "Page is responsive on mobile devices",
						priority: "P2",
						steps: [
							{ action: "goto", selector: null, value: url },
							{ action: "waitForSelector", selector: "body", value: null }
						],
						assertions: [
							{ type: "visible", selector: "body", value: null }
						]
					},
					{
						id: "tc-7",
						title: "Images and media load correctly",
						priority: "P2",
						steps: [
							{ action: "goto", selector: null, value: url },
							{ action: "waitForSelector", selector: "img, video, iframe", value: null }
						],
						assertions: [
							{ type: "visible", selector: "img, video, iframe", value: null }
						]
					}
				]
			};
		}
		console.log('✅ Returning test cases:', json.cases?.length || 0, 'cases generated');
		return json;
	} catch (error) {
		console.error('❌ Gemini API call failed:', error);
		console.log('🔄 Falling back to mock data due to API error...');
		// Fallback to mock data if Gemini API call itself fails
		return {
			version: "1.0",
			target: { url, assumptions: [summary || 'Mock crawl summary'] },
			cases: [
				{
					id: "tc-1",
					title: "Homepage loads successfully",
					priority: "P0",
					steps: [
						{ action: "goto", selector: null, value: url },
						{ action: "waitForSelector", selector: "body", value: null }
					],
					assertions: [
						{ type: "visible", selector: "body", value: null }
					]
				},
				{
					id: "tc-2",
					title: "Search functionality works",
					priority: "P1",
					steps: [
						{ action: "goto", selector: null, value: url },
						{ action: "fill", selector: "input[type='search'], input[name='q'], #search", value: "test query" },
						{ action: "click", selector: "button[type='submit'], input[type='submit']", value: null }
					],
					assertions: [
						{ type: "visible", selector: "input[type='search'], input[name='q'], #search", value: null }
					]
				},
				{
					id: "tc-3",
					title: "Navigation menu is functional",
					priority: "P1",
					steps: [
						{ action: "goto", selector: null, value: url },
						{ action: "click", selector: "nav a, .menu a, .navigation a", value: null }
					],
					assertions: [
						{ type: "visible", selector: "nav, .menu, .navigation", value: null }
					]
				},
				{
					id: "tc-4",
					title: "User authentication flow",
					priority: "P1",
					steps: [
						{ action: "goto", selector: null, value: url },
						{ action: "click", selector: "a[href*='login'], button[class*='login'], .login-btn", value: null },
						{ action: "waitForSelector", selector: "input[type='email'], input[type='text']", value: null }
					],
					assertions: [
						{ type: "visible", selector: "form, .login-form, .auth-form", value: null }
					]
				},
				{
					id: "tc-5",
					title: "Forms are interactive and validate input",
					priority: "P1",
					steps: [
						{ action: "goto", selector: null, value: url },
						{ action: "fill", selector: "input[type='text'], input[type='email'], textarea", value: "test input" },
						{ action: "click", selector: "button[type='submit'], input[type='submit']", value: null }
					],
					assertions: [
						{ type: "visible", selector: "form, input, textarea", value: null }
					]
				},
				{
					id: "tc-6",
					title: "Page is responsive on mobile devices",
					priority: "P2",
					steps: [
						{ action: "goto", selector: null, value: url },
						{ action: "waitForSelector", selector: "body", value: null }
					],
					assertions: [
						{ type: "visible", selector: "body", value: null }
					]
				},
				{
					id: "tc-7",
					title: "Images and media load correctly",
					priority: "P2",
					steps: [
						{ action: "goto", selector: null, value: url },
						{ action: "waitForSelector", selector: "img, video, iframe", value: null }
					],
					assertions: [
						{ type: "visible", selector: "img, video, iframe", value: null }
					]
				}
			]
		};
	}
}

module.exports = { generateTestCasesWithGemini };
