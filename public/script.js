// DOM elements
const searchBox = document.getElementById('searchBox');
const websiteUrlInput = document.getElementById('websiteUrl');
const searchBtn = document.getElementById('searchBtn');
const descriptionContainer = document.getElementById('descriptionContainer');
const testDescriptionInput = document.getElementById('testDescription');
const testBtn = document.getElementById('testBtn');
const urlErrorEl = document.getElementById('urlError');

// State
let isExpanded = false;
let isTesting = false;

// URL validation regex
const urlRegex = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Add event listeners
    websiteUrlInput.addEventListener('input', handleUrlInput);
    websiteUrlInput.addEventListener('keypress', handleKeyPress);
    searchBtn.addEventListener('click', handleSearch);
    testBtn.addEventListener('click', handleTest);
    
    // Add focus effects
    websiteUrlInput.addEventListener('focus', addFocusEffect);
    websiteUrlInput.addEventListener('blur', removeFocusEffect);
    testDescriptionInput.addEventListener('focus', addFocusEffect);
    testDescriptionInput.addEventListener('blur', removeFocusEffect);
});

// Handle URL input
function handleUrlInput(e) {
    const url = e.target.value.trim();
    const isValidUrl = urlRegex.test(url);
    
    // Update search button state
    searchBtn.style.opacity = isValidUrl ? '1' : '0.5';
    searchBtn.style.cursor = isValidUrl ? 'pointer' : 'not-allowed';
    
    // Show/hide inline error prompt
    if (url.length > 0 && !isValidUrl) {
        if (urlErrorEl) {
            urlErrorEl.style.display = 'block';
            urlErrorEl.textContent = 'Invalid URL. Please recheck the URL format.';
        }
    } else if (urlErrorEl) {
        urlErrorEl.style.display = 'none';
    }
    
    // Auto-expand if valid URL is entered
    if (isValidUrl && !isExpanded) {
        expandSearchBox();
    } else if (!isValidUrl && isExpanded) {
        collapseSearchBox();
    }
}

// Handle key press
function handleKeyPress(e) {
    if (e.key === 'Enter' && !isExpanded) {
        handleSearch();
    } else if (e.key === 'Enter' && isExpanded) {
        handleTest();
    }
}

// Handle search button click
function handleSearch() {
    const url = websiteUrlInput.value.trim();
    
    if (!urlRegex.test(url)) {
        if (urlErrorEl) {
            urlErrorEl.style.display = 'block';
            urlErrorEl.textContent = 'Invalid URL. Please recheck the URL format.';
        }
        showError('Please enter a valid URL');
        return;
    }
    
    // Add protocol if missing
    const fullUrl = url.startsWith('http') ? url : `https://${url}`;
    websiteUrlInput.value = fullUrl;
    
    expandSearchBox();
}

// Handle test button click
function handleTest() {
    const url = websiteUrlInput.value.trim();
    const description = testDescriptionInput.value.trim();
    
    if (!urlRegex.test(url)) {
        if (urlErrorEl) {
            urlErrorEl.style.display = 'block';
            urlErrorEl.textContent = 'Invalid URL. Please recheck the URL format.';
        }
        showError('Please enter a valid URL');
        return;
    }
    
    if (!description) {
        showError('Please describe what you want to test');
        testDescriptionInput.focus();
        return;
    }
    
    startTesting(url, description);
}

// Expand search box
function expandSearchBox() {
    if (isExpanded) return;
    
    isExpanded = true;
    descriptionContainer.classList.add('expanded');
    
    // Focus on description input after animation
    setTimeout(() => {
        testDescriptionInput.focus();
    }, 500);
    
    // Add success animation
    searchBox.style.borderColor = 'rgba(0, 212, 255, 0.5)';
    setTimeout(() => {
        searchBox.style.borderColor = 'rgba(255, 255, 255, 0.1)';
    }, 1000);
}

// Collapse search box
function collapseSearchBox() {
    if (!isExpanded) return;
    
    isExpanded = false;
    descriptionContainer.classList.remove('expanded');
    testDescriptionInput.value = '';
}

// Start testing process
function startTesting(url, description) {
    if (isTesting) return;
    
    isTesting = true;
    testBtn.classList.add('loading');
    testBtn.disabled = true;
    
    // Persist input and navigate to loading screen for generation phase
    try {
        sessionStorage.setItem('testInput', JSON.stringify({ url, description }));
    } catch (_) {}
    window.location.href = 'loading.html';
}

// Show testing results (placeholder)
function showTestingResults(url, description) {
    // Create results modal
    const modal = document.createElement('div');
    modal.className = 'results-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>Test Results</h2>
                <button class="close-btn">&times;</button>
            </div>
            <div class="modal-body">
                <div class="result-section">
                    <h3>Website Analyzed</h3>
                    <p class="url-display">${url}</p>
                </div>
                <div class="result-section">
                    <h3>Test Description</h3>
                    <p>${description}</p>
                </div>
                <div class="result-section">
                    <h3>Generated Test Cases</h3>
                    <div class="test-cases">
                        <div class="test-case">
                            <span class="test-status success">✓</span>
                            <span>Page load time analysis</span>
                        </div>
                        <div class="test-case">
                            <span class="test-status success">✓</span>
                            <span>Responsive design check</span>
                        </div>
                        <div class="test-case">
                            <span class="test-status success">✓</span>
                            <span>Accessibility compliance</span>
                        </div>
                        <div class="test-case">
                            <span class="test-status success">✓</span>
                            <span>SEO optimization check</span>
                        </div>
                    </div>
                </div>
                <div class="result-section">
                    <h3>Overall Score</h3>
                    <div class="score-display">
                        <div class="score-circle">
                            <span class="score-number">85</span>
                            <span class="score-label">/100</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn-secondary" onclick="closeModal()">Close</button>
                <button class="btn-primary" onclick="downloadReport()">Download Report</button>
            </div>
        </div>
    `;
    
    // Add modal styles
    const style = document.createElement('style');
    style.textContent = `
        .results-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            animation: fadeIn 0.3s ease;
        }
        
        .modal-content {
            background: linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 20px;
            max-width: 600px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            animation: slideUp 0.3s ease;
        }
        
        .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 2rem;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .modal-header h2 {
            color: #ffffff;
            font-size: 1.5rem;
        }
        
        .close-btn {
            background: none;
            border: none;
            color: #666666;
            font-size: 2rem;
            cursor: pointer;
            transition: color 0.3s ease;
        }
        
        .close-btn:hover {
            color: #ffffff;
        }
        
        .modal-body {
            padding: 2rem;
        }
        
        .result-section {
            margin-bottom: 2rem;
        }
        
        .result-section h3 {
            color: #00d4ff;
            margin-bottom: 1rem;
            font-size: 1.2rem;
        }
        
        .url-display {
            background: rgba(0, 212, 255, 0.1);
            padding: 1rem;
            border-radius: 10px;
            color: #00d4ff;
            word-break: break-all;
        }
        
        .test-cases {
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
        }
        
        .test-case {
            display: flex;
            align-items: center;
            gap: 1rem;
            padding: 0.5rem;
            background: rgba(255, 255, 255, 0.05);
            border-radius: 8px;
        }
        
        .test-status {
            width: 20px;
            height: 20px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
        }
        
        .test-status.success {
            background: #00ff88;
            color: #000000;
        }
        
        .score-display {
            display: flex;
            justify-content: center;
        }
        
        .score-circle {
            width: 100px;
            height: 100px;
            border-radius: 50%;
            background: linear-gradient(45deg, #00d4ff, #0099cc);
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            position: relative;
        }
        
        .score-number {
            font-size: 2rem;
            font-weight: bold;
            color: #ffffff;
        }
        
        .score-label {
            font-size: 0.8rem;
            color: #cccccc;
        }
        
        .modal-footer {
            padding: 2rem;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
            display: flex;
            gap: 1rem;
            justify-content: flex-end;
        }
        
        .btn-secondary, .btn-primary {
            padding: 0.8rem 1.5rem;
            border: none;
            border-radius: 8px;
            cursor: pointer;
            font-weight: 600;
            transition: all 0.3s ease;
        }
        
        .btn-secondary {
            background: rgba(255, 255, 255, 0.1);
            color: #ffffff;
        }
        
        .btn-secondary:hover {
            background: rgba(255, 255, 255, 0.2);
        }
        
        .btn-primary {
            background: linear-gradient(45deg, #00d4ff, #0099cc);
            color: #ffffff;
        }
        
        .btn-primary:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 15px rgba(0, 212, 255, 0.3);
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        @keyframes slideUp {
            from { transform: translateY(50px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(modal);
    
    // Add close functionality
    modal.querySelector('.close-btn').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
    
    // Add global functions
    window.closeModal = () => {
        modal.remove();
        style.remove();
    };
    
    window.downloadReport = () => {
        alert('Report download functionality will be implemented in the next phase!');
    };
}

// Show error message
function showError(message) {
    // Remove existing error
    const existingError = document.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    
    // Create error message
    const error = document.createElement('div');
    error.className = 'error-message';
    error.textContent = message;
    error.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #ff4444;
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 4px 15px rgba(255, 68, 68, 0.3);
        z-index: 1000;
        animation: slideInRight 0.3s ease;
    `;
    
    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(error);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        error.remove();
        style.remove();
    }, 3000);
}

// Add focus effects
function addFocusEffect(e) {
    e.target.parentElement.style.borderColor = 'rgba(0, 212, 255, 0.5)';
    e.target.parentElement.style.boxShadow = '0 0 0 3px rgba(0, 212, 255, 0.1)';
}

function removeFocusEffect(e) {
    e.target.parentElement.style.borderColor = 'rgba(255, 255, 255, 0.1)';
    e.target.parentElement.style.boxShadow = 'none';
}
