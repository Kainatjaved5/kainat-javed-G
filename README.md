# Kainat Javed Search Engine

A fully functional Kainat Javed-inspired search engine built with HTML, CSS, and JavaScript. This project replicates Google's clean interface and core search functionality with the Kainat Javed brand.

## Features

### Homepage
- **Kainat Javed Logo**: Colorful animated logo with the name "Kainat Javed"
- **Search Bar**: Functional search with autocomplete suggestions
- **Voice Search**: Microphone integration for voice queries (Chrome/Edge)
- **Image Search**: Camera icon for image-based searches
- **Navigation**: Header with Gmail, Images, Apps menu, and Sign in
- **Footer**: Country-specific footer with links

### Search Functionality
- **Autocomplete**: Real-time search suggestions as you type
- **Keyboard Navigation**: Arrow keys to navigate suggestions, Enter to search
- **Voice Search**: Speech-to-text input using Web Speech API
- **Image Upload**: Simulated image search functionality
- **"I'm Feeling Lucky"**: Random result selection

### Search Results Page
- **Results Display**: Formatted search results with titles, URLs, and descriptions
- **Search Stats**: Result count and timing information
- **Persistent Search**: Search bar in results page for new queries
- **Responsive Design**: Mobile-friendly layout

### Design Features
- **Pixel-Perfect Design**: Matches Google's visual design and spacing with Kainat Javed branding
- **Responsive Layout**: Works on desktop, tablet, and mobile devices
- **Smooth Animations**: Hover effects and transitions
- **Accessibility**: Semantic HTML and ARIA labels

## Files Structure

```
kainat-javed-search/
├── index.html          # Main homepage
├── results.html        # Search results page
├── styles.css          # Complete styling
├── script.js           # Homepage functionality
├── results.js          # Results page functionality
└── README.md           # This file
```

## How to Use

1. **Open the Website**: Open `index.html` in your web browser
2. **Search**: Type in the search bar and press Enter or click "Kainat Javed Search"
3. **Navigate**: Use arrow keys to navigate autocomplete suggestions
4. **Voice Search**: Click the microphone icon (Chrome/Edge only)
5. **Image Search**: Click the camera icon to upload an image
6. **Results**: View search results on the results page

## Browser Compatibility

- **Chrome**: Full functionality including voice search
- **Edge**: Full functionality including voice search
- **Firefox**: All features except voice search
- **Safari**: All features except voice search
- **Mobile**: Responsive design works on all mobile browsers

## Technical Details

### Technologies Used
- **HTML5**: Semantic markup and modern features
- **CSS3**: Flexbox, Grid, animations, and responsive design
- **JavaScript ES6+**: Modern JavaScript features
- **Web Speech API**: Voice search functionality
- **Google Fonts**: Roboto font family

### Key Features Implementation
- **Autocomplete System**: Dynamic suggestion filtering
- **State Management**: URL parameters for search queries
- **Event Handling**: Comprehensive keyboard and mouse interactions
- **Responsive Design**: Mobile-first approach with breakpoints
- **Accessibility**: ARIA labels and semantic HTML

## Customization

### Adding Search Results
Edit the `searchResults` array in `results.js` to add more search results:

```javascript
const searchResults = [
    {
        url: 'https://example.com',
        title: 'Example Title',
        description: 'Description of the result'
    }
];
```

### Modifying Suggestions
Update the `searchSuggestions` array in `script.js` to change autocomplete suggestions.

### Styling Changes
Modify `styles.css` to customize colors, fonts, and layout.

## Performance

- **Lightweight**: Minimal dependencies and fast loading
- **Optimized**: Efficient DOM manipulation and event handling
- **Responsive**: Smooth animations and transitions

## License

This project is for educational purposes only. Google is a trademark of Google LLC. This project is not affiliated with or endorsed by Google.
