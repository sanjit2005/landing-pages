# Education Landing Pages

A complete multi-page mini project featuring two separate landing pages for private universities: **Shoolini University** and **SRM University**. The project is fully responsive, API-driven, and includes lead capture functionality with Pipedream webhook integration.

## 📁 Project Structure

```
education-landing/
│
├── pages/
│   ├── uni1/                    # Shoolini University
│   │   ├── index.html
│   │   ├── styles.css
│   │   └── app.js
│   │
│   ├── uni2/                    # SRM University
│       ├── index.html
│       ├── styles.css
│       └── app.js
│
├── data/
│   ├── programs.json            # Program details for both universities
│   ├── fees.json                # Fee structure for both universities
│   └── details.json             # University information
│
├── shared/
│   └── form.js                  # Shared form handler with validation
│
└── README.md
```

## 🏫 Universities

### 1. Shoolini University
- **Location**: Solan, Himachal Pradesh
- **Established**: 2009
- **Tagline**: Rising by the Power of Knowledge
- **Color Scheme**: Blue theme

### 2. SRM University
- **Location**: Chennai, Tamil Nadu
- **Established**: 1985
- **Tagline**: World Class Education
- **Color Scheme**: Red theme

## ✨ Features

### Landing Page Components

Each landing page includes:

1. **Hero Section**
   - Full-width banner with parallax effect
   - Large heading and subtitle
   - Primary CTA button
   - External images from Unsplash

2. **About Section**
   - University overview
   - Key statistics (Established year, Accreditation)
   - Dynamic content from JSON

3. **Programs/Courses Section**
   - Grid-based layout
   - Program categories (Engineering, Management, etc.)
   - Duration and descriptions
   - Responsive cards

4. **Fee Structure Section**
   - Summary information
   - "View Fees" button
   - Modal popup with detailed fees

5. **Placements & Highlights**
   - Statistics cards (Placement rate, Companies, Packages)
   - Top recruiters list
   - Gradient background

6. **Facilities Section**
   - Grid layout showcasing campus facilities
   - Icons and descriptions
   - Hover effects

7. **Lead Capture Form**
   - Full Name
   - Email Address
   - Mobile Number (10-digit Indian format)
   - State (Dropdown with all Indian states)
   - Program of Interest
   - Year of Admission
   - Consent checkbox
   - Form validation
   - Pipedream webhook integration

8. **Footer**
   - University information
   - Quick links
   - Contact details

### Technical Features

- ✅ **Fully Responsive**: Mobile, tablet, and desktop optimized
- ✅ **API-Driven**: Content loaded from JSON files
- ✅ **Modal Component**: Dynamic fee structure modal
- ✅ **Form Validation**: Client-side validation with error handling
- ✅ **Smooth Scrolling**: Enhanced UX with smooth scroll behavior
- ✅ **Modern UI/UX**: Clean, professional design with animations
- ✅ **No Page Reload**: Form submission without page refresh
- ✅ **External Images**: Uses Unsplash for hero images

## 🚀 Getting Started

### Local Development

1. **Clone or download the project**

2. **Open in a web server**

   Since the project uses `fetch()` to load JSON files, you need to run it on a local server:

   **Option 1: Using Python**
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Python 2
   python -m SimpleHTTPServer 8000
   ```

   **Option 2: Using Node.js (http-server)**
   ```bash
   npx http-server -p 8000
   ```

   **Option 3: Using VS Code Live Server**
   - Install "Live Server" extension
   - Right-click on `pages/uni1/index.html` or `pages/uni2/index.html`
   - Select "Open with Live Server"

3. **Access the landing pages**
   - Shoolini University: `http://localhost:8000/pages/uni1/index.html`
   - SRM University: `http://localhost:8000/pages/uni2/index.html`

## 📡 Webhook Configuration

The form submits data to a Pipedream webhook. To configure:

1. **Update the webhook URL** in `shared/form.js`:
   ```javascript
   const WEBHOOK_URL = "https://your-pipedream-webhook-url.m.pipedream.net";
   ```

2. **Create a Pipedream webhook**:
   - Go to [Pipedream](https://pipedream.com)
   - Create a new workflow
   - Add an HTTP trigger
   - Copy the webhook URL
   - Replace the placeholder URL in `form.js`

### Form Payload Structure

The form sends the following JSON payload:

```json
{
  "name": "Student Name",
  "email": "student@example.com",
  "mobile": "9876543210",
  "state": "Maharashtra",
  "program": "Computer Science Engineering (4 years)",
  "year": "2024",
  "consent": true,
  "timestamp": "2024-01-15T10:30:00.000Z",
  "source": "/pages/uni1/index.html"
}
```

## 🎨 Customization

### Changing Colors

Each university has its own color scheme defined in CSS variables:

**Shoolini University** (`pages/uni1/styles.css`):
```css
:root {
    --primary-color: #1e40af;    /* Blue */
    --secondary-color: #3b82f6;
    --accent-color: #f59e0b;     /* Orange */
}
```

**SRM University** (`pages/uni2/styles.css`):
```css
:root {
    --primary-color: #dc2626;     /* Red */
    --secondary-color: #ef4444;
    --accent-color: #fbbf24;      /* Yellow */
}
```

### Updating Content

All content is stored in JSON files:

- **University Details**: Edit `data/details.json`
- **Programs**: Edit `data/programs.json`
- **Fees**: Edit `data/fees.json`

### Changing Hero Images

Update the `background-image` URL in the CSS files:
- Shoolini: `pages/uni1/styles.css` (line ~30)
- SRM: `pages/uni2/styles.css` (line ~30)

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

## 🚢 Deployment

### Netlify

1. Drag and drop the entire project folder to [Netlify Drop](https://app.netlify.com/drop)
2. Or connect your Git repository to Netlify
3. No build configuration needed

### Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the project directory
3. Follow the prompts

### GitHub Pages

1. Push the project to a GitHub repository
2. Go to Settings > Pages
3. Select the branch and folder
4. Note: You may need to adjust paths if deploying to a subdirectory

## 🔧 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 Notes

- The project uses vanilla JavaScript (no frameworks)
- All images are loaded from external sources (Unsplash)
- Form validation includes Indian mobile number format (10 digits, starting with 6-9)
- The modal component is fully functional with keyboard support (ESC to close)
- Smooth scroll behavior is implemented for anchor links

## 📄 License

This project is created for educational purposes. Feel free to use and modify as needed.

## 🤝 Contributing

This is a standalone project. For improvements or bug fixes, please update the code directly.

---

**Built with ❤️ for educational purposes**

