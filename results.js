// Sample search results data with rich details
const searchResults = [
    {
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
        title: 'JavaScript | MDN - MDN Web Docs',
        description: 'JavaScript (JS) is a lightweight, interpreted, or just-in-time compiled programming language with first-class functions. While it is most well-known as the scripting language for Web pages, many non-browser environments also use it, such as Node.js, Apache CouchDB and Adobe Acrobat.',
        richSnippet: {
            type: 'rating',
            title: 'Developer Resource',
            content: 'Comprehensive JavaScript documentation with tutorials, references, and guides for web developers.',
            rating: 4.8,
            reviews: 12543
        }
    },
    {
        url: 'https://www.javascript.com/',
        title: 'JavaScript.com',
        description: 'JavaScript.com is a resource for the JavaScript community. You will find resources and examples for JavaScript beginners as well as support for JavaScript experts. Learn JavaScript or free with our easy to use input output machine.',
        richSnippet: {
            type: 'info',
            title: 'Learning Platform',
            content: 'Interactive JavaScript learning platform with tutorials and code examples.'
        }
    },
    {
        url: 'https://en.wikipedia.org/wiki/JavaScript',
        title: 'JavaScript - Wikipedia',
        description: 'JavaScript, often abbreviated as JS, is a programming language that is one of the core technologies of the World Wide Web, alongside HTML and CSS. As of 2023, over 98% of websites use JavaScript on the client side for webpage behavior.',
        richSnippet: {
            type: 'facts',
            title: 'Programming Language',
            content: 'High-level, interpreted programming language conforming to the ECMAScript specification.',
            facts: {
                'First appeared': '1995',
                'Developer': 'Netscape Communications',
                'Typing discipline': 'Dynamic, duck',
                'Paradigm': 'Event-driven, functional, imperative'
            }
        }
    },
    {
        url: 'https://www.w3schools.com/js/',
        title: 'JavaScript Tutorial - W3Schools',
        description: 'JavaScript is the world\'s most popular programming language. JavaScript is the programming language of the Web. JavaScript is easy to learn. This tutorial will teach you JavaScript from basic to advanced.',
        richSnippet: {
            type: 'course',
            title: 'Free Tutorial',
            content: 'Step-by-step JavaScript tutorial covering basics to advanced topics with examples.',
            duration: 'Self-paced',
            level: 'Beginner to Advanced'
        }
    },
    // General web results
    {
        url: 'https://www.weather.com/',
        title: 'National and Local Weather Radar, Daily Forecast',
        description: 'The Weather Channel and weather.com provide a national and local weather forecast for cities, as well as weather radar, report and hurricane coverage.',
        richSnippet: {
            type: 'weather',
            title: 'Weather Service',
            content: 'Accurate weather forecasts, radar maps, and severe weather alerts.',
            current: '72°F Sunny',
            forecast: 'High: 78°, Low: 65°'
        }
    },
    {
        url: 'https://news.google.com/',
        title: 'Latest News - Kainat Javed News',
        description: 'Comprehensive up-to-date news coverage, aggregated from sources all over the world by Kainat Javed News. Find breaking news, multimedia, reviews & opinion on business, sports, movies, travel, books, jobs, education, real estate, cars.',
        richSnippet: {
            type: 'news',
            title: 'News Aggregator',
            content: 'Personalized news feed from thousands of sources worldwide.',
            update: 'Updated 2 minutes ago',
            sources: '10,000+ sources'
        }
    },
    {
        url: 'https://www.allrecipes.com/',
        title: 'Allrecipes | Recipes, Cooking Tips, Meal Ideas',
        description: 'Find and share everyday cooking inspiration on Allrecipes. Discover recipes, cooks, videos, and how-tos based on the food you love and the friends you follow.',
        richSnippet: {
            type: 'rating',
            title: 'Recipe Database',
            content: 'Collection of home-cooked recipes with reviews and cooking tips.',
            rating: 4.6,
            reviews: 890234,
            recipes: '50,000+ recipes'
        }
    },
    {
        url: 'https://www.imdb.com/',
        title: 'IMDb - Movies, TV and Celebrities',
        description: 'IMDb is the world\'s most popular and authoritative source for movie, TV and celebrity content. Find ratings and reviews for the newest movies and TV shows.',
        richSnippet: {
            type: 'rating',
            title: 'Entertainment Database',
            content: 'Database of movies, TV shows, and celebrity information with ratings.',
            rating: 4.7,
            reviews: 2345678,
            titles: '8.5+ million titles'
        }
    },
    {
        url: 'https://www.tripadvisor.com/',
        title: 'Tripadvisor: Reviews of Hotels, Flights and Vacations',
        description: 'Tripadvisor compares prices from hundreds of travel sites to help you find the right price on hotels, flights, cruises, and rental cars.',
        richSnippet: {
            type: 'rating',
            title: 'Travel Platform',
            content: 'Travel reviews, booking platform, and destination guides.',
            rating: 4.5,
            reviews: 5678901,
            reviews_text: 'Millions of travel reviews'
        }
    },
    {
        url: 'https://www.amazon.com/',
        title: 'Amazon.com: Online Shopping for Electronics',
        description: 'Free shipping on millions of items. Get the best of Shopping and Entertainment with Prime. Enjoy low prices and great deals on the largest selection of everyday essentials and other products.',
        richSnippet: {
            type: 'shopping',
            title: 'Online Store',
            content: 'E-commerce platform with vast product selection and fast shipping.',
            products: '300+ million products',
            shipping: 'Free Prime shipping'
        }
    },
    {
        url: 'https://www.mayoclinic.org/',
        title: 'Mayo Clinic - Mayo Clinic',
        description: 'Mayo Clinic College of Medicine and Science is the entry point for information on education programs at Mayo Clinic, including faculty, medical and research training, postdoctoral openings.',
        richSnippet: {
            type: 'health',
            title: 'Medical Institution',
            content: 'Non-profit academic medical center focused on integrated health care.',
            founded: '1864',
            locations: '19 hospitals',
            doctors: '4,500+ physicians'
        }
    },
    {
        url: 'https://www.coursera.org/',
        title: 'Coursera | Online Courses & Credentials From Top Educators',
        description: 'Join Coursera for free and learn online. Build skills with courses, certificates, and degrees from world-class universities and companies.',
        richSnippet: {
            type: 'education',
            title: 'Online Learning',
            content: 'Online courses and degrees from top universities and companies.',
            courses: '5,000+ courses',
            partners: '300+ partners',
            students: '92 million learners'
        }
    }
];

// Knowledge panel data
const knowledgePanels = {
    'javascript': {
        title: 'JavaScript',
        image: '📚',
        description: 'JavaScript is a programming language that is one of the core technologies of the World Wide Web, alongside HTML and CSS. It enables interactive web pages and is an essential part of web applications.',
        facts: {
            'Designed by': 'Brendan Eich',
            'First appeared': 'December 4, 1995',
            'Developer': 'Netscape, Mozilla Foundation',
            'Filename extension': '.js',
            'Paradigm': 'Multi-paradigm',
            'Typing discipline': 'Dynamic, duck'
        }
    },
    'weather': {
        title: 'Weather Forecast',
        image: '🌤️',
        description: 'Weather is the state of the atmosphere, describing for example the degree to which it is hot or cold, wet or dry, calm or stormy, clear or cloudy.',
        facts: {
            'Current Temp': '72°F',
            'Condition': 'Partly Cloudy',
            'Humidity': '65%',
            'Wind': '8 mph NW',
            'UV Index': '6 (High)',
            'Sunrise': '6:42 AM',
            'Sunset': '7:28 PM'
        }
    },
    'default': {
        title: 'Kainat Javed Search',
        image: '🔍',
        description: 'Find relevant information from across the web with Kainat Javed search. Get the most relevant results based on your query.',
        facts: {
            'Results found': 'Millions',
            'Search time': '0.23 seconds',
            'Sources': 'Web, Images, News',
            'Updated': 'Real-time',
            'Language': 'English',
            'Region': 'India'
        }
    }
};

// People Also Ask data
const peopleAlsoAskData = [
    {
        question: 'What is JavaScript used for?',
        answer: 'JavaScript is primarily used for creating interactive web pages, web applications, mobile applications, server-side development with Node.js, game development, and more. It\'s one of the most popular programming languages in the world.'
    },
    {
        question: 'Is JavaScript easy to learn for beginners?',
        answer: 'JavaScript is considered relatively easy to learn for beginners compared to other programming languages. It has a forgiving syntax, runs in any web browser, and has extensive documentation and learning resources available online.'
    },
    {
        question: 'What is the difference between Java and JavaScript?',
        answer: 'Java and JavaScript are completely different programming languages. Java is a compiled, object-oriented language primarily used for backend development, while JavaScript is an interpreted language primarily used for frontend web development.'
    },
    {
        question: 'Can I get a job with only JavaScript?',
        answer: 'Yes, JavaScript skills alone can lead to various job opportunities including frontend developer, full-stack developer, mobile app developer, and more. Many tech companies specifically look for JavaScript expertise.'
    }
];

// Related searches data
const relatedSearchesData = [
    'javascript tutorial for beginners',
    'javascript examples',
    'javascript vs python',
    'javascript frameworks',
    'learn javascript online',
    'javascript projects',
    'javascript interview questions',
    'javascript certification'
];

// Get search query from URL
function getSearchQuery() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('q') || '';
}

// Display search results
function displayResults(query) {
    const resultsContainer = document.getElementById('searchResults');
    const resultsStats = document.getElementById('resultsStats');
    const resultsSearchInput = document.getElementById('resultsSearchInput');
    const knowledgePanel = document.getElementById('knowledgePanel');
    const peopleAlsoAsk = document.getElementById('peopleAlsoAsk');
    const relatedLinks = document.getElementById('relatedLinks');
    
    // Set search input value
    resultsSearchInput.value = query;
    
    // If no query, show default results
    if (!query || query.trim() === '') {
        resultsStats.textContent = '';
        resultsContainer.innerHTML = '';
        knowledgePanel.innerHTML = '';
        peopleAlsoAsk.innerHTML = '';
        relatedLinks.innerHTML = '';
        return;
    }
    
    // Filter results based on query - smart matching
    const filteredResults = searchResults.filter(result => {
        const queryLower = query.toLowerCase();
        const titleLower = result.title.toLowerCase();
        const descLower = result.description.toLowerCase();
        const urlLower = result.url.toLowerCase();
        
        // Check for exact matches or partial matches
        return titleLower.includes(queryLower) || 
               descLower.includes(queryLower) || 
               urlLower.includes(queryLower) ||
               queryLower.split(' ').some(word => 
                   word.length > 2 && (titleLower.includes(word) || descLower.includes(word))
               );
    });
    
    // If no specific matches, show top results
    const resultsToShow = filteredResults.length > 0 ? filteredResults : searchResults.slice(0, 8);
    
    // Sort results by relevance (exact matches first)
    resultsToShow.sort((a, b) => {
        const queryLower = query.toLowerCase();
        const aTitle = a.title.toLowerCase();
        const bTitle = b.title.toLowerCase();
        
        // Exact title match gets highest priority
        if (aTitle === queryLower) return -1;
        if (bTitle === queryLower) return 1;
        
        // Title starts with query gets second priority
        if (aTitle.startsWith(queryLower) && !bTitle.startsWith(queryLower)) return -1;
        if (bTitle.startsWith(queryLower) && !aTitle.startsWith(queryLower)) return 1;
        
        // Alphabetical order as fallback
        return aTitle.localeCompare(bTitle);
    });
    
    // Display stats
    const resultCount = resultsToShow.length;
    const time = (Math.random() * 0.3 + 0.2).toFixed(2);
    resultsStats.textContent = `About ${resultCount} results (${time} seconds)`;
    
    // Display knowledge panel
    displayKnowledgePanel(query);
    
    // Display People Also Ask
    displayPeopleAlsoAsk(query);
    
    // Display related searches
    displayRelatedSearches(query);
    
    // Display results
    if (resultsToShow.length > 0) {
        resultsContainer.innerHTML = resultsToShow.map(result => `
            <div class="result-item">
                <div class="result-url">${truncateUrl(result.url)}</div>
                <a href="${result.url}" class="result-title" target="_blank">${highlightQuery(result.title, query)}</a>
                <div class="result-description">${highlightQuery(result.description, query)}</div>
                ${result.richSnippet ? displayRichSnippet(result.richSnippet, query) : ''}
            </div>
        `).join('');
    } else {
        resultsContainer.innerHTML = `
            <div class="no-results">
                <h3>No results found</h3>
                <p>Try different keywords or check your spelling</p>
            </div>
        `;
    }
}

// Display knowledge panel
function displayKnowledgePanel(query) {
    const knowledgePanel = document.getElementById('knowledgePanel');
    const queryLower = query.toLowerCase();
    
    let panelData = knowledgePanels.default;
    
    // Find relevant panel data
    if (queryLower.includes('javascript')) {
        panelData = knowledgePanels.javascript;
    } else if (queryLower.includes('weather')) {
        panelData = knowledgePanels.weather;
    }
    
    knowledgePanel.innerHTML = `
        <h3>${panelData.title}</h3>
        <div class="knowledge-image">${panelData.image}</div>
        <div class="knowledge-info">${panelData.description}</div>
        <div class="knowledge-facts">
            ${Object.entries(panelData.facts).map(([label, value]) => `
                <div class="knowledge-fact">
                    <span class="fact-label">${label}</span>
                    <span class="fact-value">${value}</span>
                </div>
            `).join('')}
        </div>
    `;
}

// Display People Also Ask
function displayPeopleAlsoAsk(query) {
    const peopleAlsoAsk = document.getElementById('peopleAlsoAsk');
    const queryLower = query.toLowerCase();
    
    let questions = peopleAlsoAskData;
    
    // Use generic questions if not JavaScript related
    if (!queryLower.includes('javascript')) {
        questions = [
            {
                question: `What is ${query}?`,
                answer: `Find comprehensive information about ${query} including definitions, examples, and detailed explanations from reliable sources.`
            },
            {
                question: `How to use ${query}?`,
                answer: `Learn step-by-step instructions and best practices for using ${query} effectively with practical examples and expert guidance.`
            },
            {
                question: `Benefits of ${query}`,
                answer: `Discover the advantages and benefits of ${query} with detailed analysis and real-world applications.`
            },
            {
                question: `${query} tutorial`,
                answer: `Get comprehensive tutorials and learning resources for ${query} suitable for beginners and advanced users.`
            }
        ];
    }
    
    peopleAlsoAsk.innerHTML = `
        <h3 style="color: #202124; font-size: 20px; margin-bottom: 16px;">People also ask</h3>
        ${questions.map((item, index) => `
            <div class="paa-item">
                <div class="paa-question" onclick="togglePAA(${index})">
                    <span>${item.question}</span>
                    <svg class="paa-arrow" width="20" height="20" viewBox="0 0 24 24">
                        <path d="M7 10l5 5 5-5z"/>
                    </svg>
                </div>
                <div class="paa-answer" id="paa-answer-${index}">
                    ${item.answer}
                </div>
            </div>
        `).join('')}
    `;
}

// Display related searches
function displayRelatedSearches(query) {
    const relatedLinks = document.getElementById('relatedLinks');
    
    relatedLinks.innerHTML = relatedSearchesData.map(search => `
        <a href="results.html?q=${encodeURIComponent(search)}" class="related-link">${search}</a>
    `).join('');
}

// Display rich snippets
function displayRichSnippet(snippet, query) {
    let snippetHtml = '<div class="result-snippet">';
    
    snippetHtml += `<div class="snippet-title">${snippet.title}</div>`;
    snippetHtml += `<div class="snippet-content">${snippet.content}</div>`;
    
    if (snippet.type === 'rating' && snippet.rating) {
        snippetHtml += `
            <div class="snippet-rating">
                ${generateStars(snippet.rating)}
                <span>${snippet.rating} (${snippet.reviews?.toLocaleString() || ''} reviews)</span>
            </div>
        `;
    }
    
    if (snippet.facts) {
        snippetHtml += '<div style="margin-top: 8px;">';
        Object.entries(snippet.facts).forEach(([key, value]) => {
            snippetHtml += `<div style="font-size: 12px; color: #5f6368;"><strong>${key}:</strong> ${value}</div>`;
        });
        snippetHtml += '</div>';
    }
    
    snippetHtml += '</div>';
    return snippetHtml;
}

// Generate star rating
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<span class="star">★</span>';
    }
    if (hasHalfStar) {
        stars += '<span class="star">☆</span>';
    }
    
    return stars;
}

// Toggle People Also Ask
function togglePAA(index) {
    const paaItem = document.querySelectorAll('.paa-item')[index];
    paaItem.classList.toggle('expanded');
}

// Truncate URL for display
function truncateUrl(url) {
    if (url.length > 60) {
        return url.substring(0, 35) + '...' + url.substring(url.length - 20);
    }
    return url;
}

// Highlight query in text
function highlightQuery(text, query) {
    if (!query) return text;
    
    // Split query into words and highlight each
    const words = query.toLowerCase().split(' ').filter(word => word.length > 1);
    let highlightedText = text;
    
    words.forEach(word => {
        const regex = new RegExp(`(${word})`, 'gi');
        highlightedText = highlightedText.replace(regex, '<strong>$1</strong>');
    });
    
    return highlightedText;
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    const query = getSearchQuery();
    if (query) {
        displayResults(query);
    }
    
    // Add search functionality
    const resultsSearchInput = document.getElementById('resultsSearchInput');
    resultsSearchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            const newQuery = this.value.trim();
            if (newQuery) {
                window.location.href = `results.html?q=${encodeURIComponent(newQuery)}`;
            }
        }
    });
    
    // Back to home
    document.querySelector('.results-logo').addEventListener('click', function() {
        window.location.href = 'index.html';
    });
    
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
