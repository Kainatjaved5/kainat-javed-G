// Sample search suggestions data
const searchSuggestions = [
    'javascript tutorial',
    'javascript examples',
    'javascript vs python',
    'javascript array methods',
    'javascript async await',
    'javascript frameworks',
    'javascript interview questions',
    'javascript projects',
    'weather today',
    'latest news',
    'easy recipes',
    'movie reviews',
    'travel destinations',
    'online shopping',
    'health tips',
    'online courses'
];

// Sample search results data
const searchResults = [
    {
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
        title: 'JavaScript | MDN - MDN Web Docs',
        description: 'JavaScript (JS) is a lightweight, interpreted, or just-in-time compiled programming language with first-class functions. While it is most well-known as the scripting language for Web pages...'
    },
    {
        url: 'https://www.javascript.com/',
        title: 'JavaScript.com',
        description: 'JavaScript.com is a resource for the JavaScript community. You will find resources and examples for JavaScript beginners as well as support for JavaScript experts.'
    },
    {
        url: 'https://en.wikipedia.org/wiki/JavaScript',
        title: 'JavaScript - Wikipedia',
        description: 'JavaScript, often abbreviated as JS, is a programming language that is one of the core technologies of the World Wide Web, alongside HTML and CSS.'
    },
    {
        url: 'https://www.w3schools.com/js/',
        title: 'JavaScript Tutorial - W3Schools',
        description: 'JavaScript is the world\'s most popular programming language. JavaScript is the programming language of the Web. JavaScript is easy to learn. This tutorial will teach you JavaScript from basic to advanced.'
    }
];

// DOM elements
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const luckyBtn = document.getElementById('luckyBtn');
const suggestions = document.getElementById('suggestions');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Set placeholder
    searchInput.placeholder = 'Search Kainat Javed or type a URL';
    
    // Event listeners
    searchInput.addEventListener('input', handleInput);
    searchInput.addEventListener('focus', handleInput);
    searchInput.addEventListener('keydown', handleKeydown);
    searchBtn.addEventListener('click', performSearch);
    luckyBtn.addEventListener('click', performLuckySearch);
    
    // Hide suggestions when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.search-box-container')) {
            suggestions.style.display = 'none';
        }
    });
});

function handleInput() {
    const query = searchInput.value.trim();
    
    if (query.length > 0) {
        showSuggestions(query);
    } else {
        suggestions.style.display = 'none';
    }
}

function showSuggestions(query) {
    // Filter suggestions based on query
    const filteredSuggestions = searchSuggestions.filter(suggestion => 
        suggestion.toLowerCase().includes(query.toLowerCase())
    );
    
    if (filteredSuggestions.length > 0) {
        suggestions.innerHTML = '';
        
        filteredSuggestions.forEach(suggestion => {
            const item = document.createElement('div');
            item.className = 'suggestion-item';
            item.innerHTML = `
                <svg width="20" height="20" viewBox="0 0 24 24">
                    <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
                </svg>
                <span>${highlightMatch(suggestion, query)}</span>
            `;
            item.addEventListener('click', () => {
                searchInput.value = suggestion;
                suggestions.style.display = 'none';
                performSearch();
            });
            suggestions.appendChild(item);
        });
        
        suggestions.style.display = 'block';
    } else {
        suggestions.style.display = 'none';
    }
}

function highlightMatch(text, query) {
    const regex = new RegExp(`(${query})`, 'gi');
    return text.replace(regex, '<strong>$1</strong>');
}

function handleKeydown(e) {
    const items = suggestions.querySelectorAll('.suggestion-item');
    let selectedIndex = -1;
    
    // Find currently selected item
    items.forEach((item, index) => {
        if (item.classList.contains('selected')) {
            selectedIndex = index;
        }
    });
    
    if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (selectedIndex < items.length - 1) {
            if (selectedIndex >= 0) {
                items[selectedIndex].classList.remove('selected');
            }
            items[selectedIndex + 1].classList.add('selected');
            searchInput.value = items[selectedIndex + 1].textContent.trim();
        }
    } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (selectedIndex > 0) {
            items[selectedIndex].classList.remove('selected');
            items[selectedIndex - 1].classList.add('selected');
            searchInput.value = items[selectedIndex - 1].textContent.trim();
        }
    } else if (e.key === 'Enter') {
        e.preventDefault();
        if (selectedIndex >= 0) {
            searchInput.value = items[selectedIndex].textContent.trim();
        }
        performSearch();
    } else if (e.key === 'Escape') {
        suggestions.style.display = 'none';
    }
}

function performSearch() {
    const query = searchInput.value.trim();
    if (query) {
        // Store search query
        localStorage.setItem('lastSearch', query);
        
        // Redirect to results page
        window.location.href = `results.html?q=${encodeURIComponent(query)}`;
    }
}

function performLuckySearch() {
    const query = searchInput.value.trim();
    if (query) {
        // Simulate "I'm Feeling Lucky" - redirect to first result
        const luckyResult = searchResults[0];
        if (luckyResult) {
            window.open(luckyResult.url, '_blank');
        } else {
            // Fallback to regular search
            performSearch();
        }
    }
}

// Voice search functionality
document.querySelector('.mic-icon')?.addEventListener('click', function() {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';
        
        recognition.onstart = function() {
            this.style.fill = '#ea4335';
        };
        
        recognition.onresult = function(event) {
            const transcript = event.results[0][0].transcript;
            searchInput.value = transcript;
            performSearch();
        };
        
        recognition.onerror = function(event) {
            console.error('Speech recognition error:', event.error);
        };
        
        recognition.onend = function() {
            this.style.fill = '#4285f4';
        };
        
        recognition.start();
    } else {
        alert('Speech recognition is not supported in your browser. Please try Chrome or Edge.');
    }
});

// Image search functionality
document.querySelector('.camera-icon')?.addEventListener('click', function() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = function(e) {
        const file = e.target.files[0];
        if (file) {
            // Simulate image search
            alert(`Image search for: ${file.name}\n\nThis would normally analyze the image and show visual search results.`);
        }
    };
    input.click();
});

// Add selected class styling
const style = document.createElement('style');
style.textContent = `
    .suggestion-item.selected {
        background-color: #f8f9fa;
    }
`;
document.head.appendChild(style);

// Apps button functionality
document.querySelector('.apps-button').addEventListener('click', function() {
    const appsMenu = document.createElement('div');
    appsMenu.style.cssText = `
        position: absolute;
        top: 60px;
        right: 20px;
        background: white;
        border: 1px solid #dfe1e5;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(32,33,36,.28);
        padding: 10px;
        z-index: 1000;
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 5px;
        min-width: 320px;
    `;
    
    const apps = [
        { name: 'Account', url: 'https://myaccount.google.com/', icon: '👤' },
        { name: 'Search', url: 'https://www.google.com', icon: '🔍' },
        { name: 'Maps', url: 'https://maps.google.com', icon: '🗺️' },
        { name: 'YouTube', url: 'https://youtube.com', icon: '📺' },
        { name: 'Play', url: 'https://play.google.com', icon: '🎮' },
        { name: 'News', url: 'https://news.google.com', icon: '📰' },
        { name: 'Gmail', url: 'https://gmail.com', icon: '📧' },
        { name: 'Meet', url: 'https://meet.google.com', icon: '📹' },
        { name: 'Chat', url: 'https://chat.google.com', icon: '💬' },
        { name: 'Contacts', url: 'https://contacts.google.com', icon: '👥' },
        { name: 'Drive', url: 'https://drive.google.com', icon: '💾' },
        { name: 'Calendar', url: 'https://calendar.google.com', icon: '📅' },
        { name: 'Translate', url: 'https://translate.google.com', icon: '🌐' },
        { name: 'Photos', url: 'https://photos.google.com', icon: '🖼️' },
        { name: 'Duo', url: 'https://duo.google.com', icon: '📞' },
        { name: 'Chrome', url: 'https://chrome.google.com', icon: '🌐' },
        { name: 'Shopping', url: 'https://shopping.google.com', icon: '🛒' },
        { name: 'Finance', url: 'https://finance.google.com', icon: '💰' }
    ];
    
    apps.forEach(app => {
        const appItem = document.createElement('a');
        appItem.href = app.url;
        appItem.target = '_blank';
        appItem.style.cssText = `
            display: flex;
            flex-direction: column;
            align-items: center;
            padding: 10px;
            text-decoration: none;
            color: #3c4043;
            border-radius: 4px;
            transition: background-color 0.1s;
            font-size: 12px;
        `;
        appItem.innerHTML = `
            <span style="font-size: 24px; margin-bottom: 4px;">${app.icon}</span>
            <span>${app.name}</span>
        `;
        appItem.addEventListener('mouseenter', () => {
            appItem.style.backgroundColor = '#f8f9fa';
        });
        appItem.addEventListener('mouseleave', () => {
            appItem.style.backgroundColor = 'transparent';
        });
        appsMenu.appendChild(appItem);
    });
    
    document.body.appendChild(appsMenu);
    
    // Close menu when clicking outside
    function closeAppsMenu(e) {
        if (!appsMenu.contains(e.target) && e.target !== document.querySelector('.apps-button')) {
            appsMenu.remove();
            document.removeEventListener('click', closeAppsMenu);
        }
    }
    setTimeout(() => {
        document.addEventListener('click', closeAppsMenu);
    }, 100);
});

// Sign in button functionality
document.querySelector('.sign-in-btn').addEventListener('click', function() {
    window.open('https://accounts.google.com/signin', '_blank');
});

// Settings functionality
function showSettings() {
    const settingsModal = document.createElement('div');
    settingsModal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    const settingsContent = document.createElement('div');
    settingsContent.style.cssText = `
        background: white;
        border-radius: 8px;
        padding: 30px;
        max-width: 500px;
        width: 90%;
        box-shadow: 0 4px 6px rgba(32,33,36,.28);
    `;
    
    settingsContent.innerHTML = `
        <h2 style="margin-bottom: 20px; color: #202124;">Kainat Javed Search Settings</h2>
        <div style="margin-bottom: 15px;">
            <label style="display: block; margin-bottom: 5px; color: #5f6368;">Search Language</label>
            <select style="width: 100%; padding: 8px; border: 1px solid #dfe1e5; border-radius: 4px;">
                <option>English</option>
                <option>हिन्दी</option>
                <option>বাংলা</option>
                <option>తెలుగు</option>
                <option>मराठी</option>
                <option>தமிழ்</option>
            </select>
        </div>
        <div style="margin-bottom: 15px;">
            <label style="display: block; margin-bottom: 5px; color: #5f6368;">Number of Results</label>
            <select style="width: 100%; padding: 8px; border: 1px solid #dfe1e5; border-radius: 4px;">
                <option>10 results</option>
                <option>20 results</option>
                <option>50 results</option>
                <option>100 results</option>
            </select>
        </div>
        <div style="margin-bottom: 20px;">
            <label style="display: flex; align-items: center; color: #5f6368;">
                <input type="checkbox" style="margin-right: 8px;" checked>
                SafeSearch
            </label>
        </div>
        <div style="display: flex; gap: 10px; justify-content: flex-end;">
            <button onclick="this.closest('.settings-modal').remove()" style="padding: 8px 16px; border: 1px solid #dfe1e5; background: #f8f9fa; border-radius: 4px; cursor: pointer;">Cancel</button>
            <button onclick="alert('Settings saved!'); this.closest('.settings-modal').remove()" style="padding: 8px 16px; background: #1a73e8; color: white; border: none; border-radius: 4px; cursor: pointer;">Save</button>
        </div>
    `;
    
    settingsModal.className = 'settings-modal';
    settingsModal.appendChild(settingsContent);
    document.body.appendChild(settingsModal);
    
    settingsModal.addEventListener('click', function(e) {
        if (e.target === settingsModal) {
            settingsModal.remove();
        }
    });
}
