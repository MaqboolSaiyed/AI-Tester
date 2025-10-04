# AI Website Tester 🚀

An intelligent website testing platform that uses AI to automatically generate and execute comprehensive test cases for any website. Built with Node.js, Express, and Google's Gemini AI, deployed on Vercel.

## 🌟 Features

- **AI-Powered Test Generation**: Uses Google Gemini 2.0 Flash to generate intelligent test cases based on website content and user descriptions
- **Interactive Web Interface**: Modern, responsive UI with animations and glassmorphism effects
- **Real-time Testing**: Live test execution with progress tracking and detailed results
- **Comprehensive Reports**: Detailed test results with performance metrics and recommendations
- **PDF Export**: Download test cases and results as professional PDF reports
- **Smart Fallbacks**: Robust error handling with comprehensive mock data when AI fails

## 🏗️ Project Structure

```
ai-website-tester/
├── public/                  # Static frontend files (deployed to Vercel)
│   ├── index.html           # Main search page
│   ├── loading.html         # Test case generation loading
│   ├── testcases.html       # Test case selection page
│   ├── testing.html         # Test execution loading
│   ├── results.html         # Results dashboard
│   ├── styles.css           # All styling and animations
│   ├── script.js            # Frontend JavaScript
│   └── package.json         # Frontend dependencies
├── backend/                 # Node.js API server
│   ├── src/
│   │   ├── app.js          # Main Express application
│   │   ├── routes/         # API route handlers
│   │   └── services/       # Gemini AI integration
│   └── package.json        # Backend dependencies
├── .env                    # Environment variables (local only)
├── .env.example            # Environment template
├── vercel.json             # Vercel deployment config
├── .gitignore             # Git ignore rules
└── README.md              # This file
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- Google Gemini API key
- Git

### Environment Setup

1. **Copy the environment template:**
   ```bash
   cp .env.example .env
   ```

2. **Edit `.env` and add your Gemini API key:**
   ```
   GEMINI_API_KEY=your_actual_api_key_here
   ```

3. **Never commit the `.env` file** - it's already in `.gitignore`

### Local Development

1. **Initialize your own repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: AI Website Tester"
   ```

2. **Install dependencies**
   ```bash
   # Install backend dependencies
   cd backend && npm install && cd ..
   
   # Install frontend dependencies  
   cd public && npm install && cd ..
   ```

3. **Set up environment variables**
   ```bash
   # Copy the example config
   cp backend/config.example.js backend/config.js
   
   # Edit backend/.env and add your Gemini API key
   echo "GEMINI_API_KEY=your_api_key_here" > backend/.env
   echo "PORT=3001" >> backend/.env
   echo "NODE_ENV=development" >> backend/.env
   ```

4. **Start the development servers**
   ```bash
   npm run dev
   ```

   This will start:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001

### Production Deployment on Vercel

1. **Create GitHub Repository**
   - Create a new repository on GitHub
   - Connect your local repository:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/ai-website-tester.git
   git push -u origin main
   ```

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com) and sign up with GitHub
   - Click "New Project" and import your repository
   - Add environment variable: `GEMINI_API_KEY` with your API key
   - Deploy automatically

## 🔧 API Endpoints

### Test Case Generation
- `POST /api/crawl` - Start website crawling
- `GET /api/crawl/:jobId` - Get crawl status
- `POST /api/generate` - Generate test cases with AI

### Test Execution
- `POST /api/run` - Start test execution
- `GET /api/run/:jobId` - Get test execution status
- `GET /api/results/:jobId` - Get test results

## 🧠 AI Integration

The project uses Google Gemini 2.0 Flash for intelligent test case generation:

- **Model**: `gemini-2.0-flash-exp`
- **Fallback**: Comprehensive mock data (7 test cases) if AI fails
- **Minimum Test Cases**: 6-7 test cases per generation
- **Smart Prompting**: Context-aware prompts based on website content

## 🎨 Frontend Features

### Pages
1. **Search Page** (`index.html`)
   - URL validation with inline error messages
   - Expandable description section
   - Testing suggestions and guidance
   - Smooth animations and transitions

2. **Loading Page** (`loading.html`)
   - Animated loading indicators
   - Real-time progress updates
   - Background processing status

3. **Test Cases Page** (`testcases.html`)
   - Interactive test case selection
   - Editable test descriptions
   - Priority-based organization
   - Custom test case addition

4. **Testing Page** (`testing.html`)
   - Test execution progress
   - Real-time status updates
   - Animated progress indicators

5. **Results Dashboard** (`results.html`)
   - Comprehensive test results
   - Interactive charts and visualizations
   - Collapsible detailed information
   - PDF export functionality
   - Performance metrics

### Styling
- **Theme**: Dark theme with midnight black backgrounds
- **Effects**: Glassmorphism, gradients, and smooth animations
- **Responsive**: Mobile-first design with breakpoints
- **Charts**: Chart.js integration for data visualization

## 🛠️ Troubleshooting

### Common Issues and Solutions

#### 1. "Setup failed: Failed to execute 'json' on 'Response': Unexpected end of JSON input"
**Cause**: Frontend calling wrong port or backend not responding
**Solution**: 
- Ensure backend is running on port 3001
- Check all API calls use `http://localhost:3001`
- Verify CORS is enabled in backend

#### 2. "Error: GEMINI_API_KEY is not set"
**Cause**: Environment variable not loaded
**Solution**:
- Create `backend/.env` file with your API key
- Ensure `.env` file is in the correct location
- Restart the backend server

#### 3. "GoogleGenerativeAI Error: 404 Not Found models/gemini-1.5-pro"
**Cause**: Using deprecated Gemini model
**Solution**: 
- Updated to `gemini-2.0-flash-exp` in `backend/src/services/geminiClient.js`
- Model is automatically updated in the codebase

#### 4. "Error: Gemini did not return valid JSON"
**Cause**: AI returning non-JSON response
**Solution**:
- Added JSON cleaning and validation
- Implemented fallback to mock data
- Enhanced prompts for better JSON output

#### 5. "Only 4 test cases generated instead of 6-7"
**Cause**: AI not following minimum requirements
**Solution**:
- Added explicit validation for minimum 6 test cases
- Enhanced prompts with clear requirements
- Implemented automatic fallback to comprehensive mock data

#### 6. "Search button disappears after adding description"
**Cause**: CSS overflow and positioning issues
**Solution**:
- Adjusted `.description-container.expanded` max-height
- Fixed button positioning and z-index
- Added proper overflow handling

#### 7. "PDF alignment and formatting issues"
**Cause**: Incorrect PDF generation parameters
**Solution**:
- Fixed text positioning and alignment
- Added proper page breaks and margins
- Improved status badge rendering

### Development Issues

#### Port Conflicts
```bash
# Kill processes on specific ports
npx kill-port 3000
npx kill-port 3001
```

#### Dependency Issues
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

#### Environment Variables
```bash
# Check if .env is loaded
node -e "console.log(process.env.GEMINI_API_KEY)"
```

## 📊 Performance Features

- **Lazy Loading**: Charts and heavy components load on demand
- **Caching**: Session storage for test data persistence
- **Optimized Assets**: Minified CSS and JavaScript
- **Efficient API Calls**: Polling with exponential backoff
- **Error Recovery**: Graceful fallbacks and retry mechanisms

## 🔒 Security Features

- **CORS Protection**: Configured for specific origins
- **Helmet Security**: Security headers and protection
- **Input Validation**: URL and data validation
- **Environment Variables**: Secure API key storage
- **Error Handling**: No sensitive data in error messages

## 🧪 Testing

The project includes comprehensive test case generation covering:

- **Functionality Testing**: Core features and user flows
- **Performance Testing**: Load times and responsiveness
- **Accessibility Testing**: Screen reader compatibility
- **SEO Testing**: Meta tags and search optimization
- **Security Testing**: Input validation and XSS protection
- **Cross-browser Testing**: Compatibility across browsers
- **Mobile Testing**: Responsive design validation

## 📈 Future Enhancements

- [ ] Real browser automation with Playwright
- [ ] Database integration for test history
- [ ] User authentication and test management
- [ ] Advanced AI models for better test generation
- [ ] Integration with CI/CD pipelines
- [ ] Custom test case templates
- [ ] Team collaboration features

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Google Gemini AI for intelligent test case generation
- Vercel for seamless deployment
- Chart.js for data visualization
- The open-source community for various dependencies

## 📞 Support

If you encounter any issues or have questions:

1. Check the troubleshooting section above
2. Search existing GitHub issues
3. Create a new issue with detailed information
4. Include error logs and steps to reproduce

---

**Built with ❤️ by the AI Tester Team**