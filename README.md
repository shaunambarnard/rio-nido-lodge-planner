# Rio Nido Lodge Travel Planner

A comprehensive, personalized travel planning application for Rio Nido Lodge guests, featuring 150+ local businesses with curated Local Insider content.

## 🌟 Features

### Core Planning
- **Guest Name Personalization** - Personalized itineraries
- **Smart Calendar Picker** - Filters businesses by day-of-week hours
- **Multi-Day Planning** - Generate 1-5 day itineraries
- **Budget Level Selection** - $, $$, $$$, $$$$
- **Interest-Based Filtering** - Wine, Food, Nature, Water, Wellness, Art

### Geographic Intelligence
- **6 Geographic Zones** - Central, North, South, Healdsburg, Occidental, Coast
- **Smart Routing** - Anti-backtracking algorithm
- **Visual Route Display** - Shows flow between zones with drive times
- **Zone-Based Optimization** - Prevents inefficient travel patterns

### Local Insider Content
- **Insider Stories** - 2-3 sentences about each business
- **5 Insider Tips** - Specific local knowledge per business
- **Local Secrets** - One special "locals only" tip
- **Best For** - Who would enjoy this business most

### Guest Features
- **Email Itinerary** - Send complete plan with insider tips
- **Download/Print** - Save itinerary as text file
- **Photo Uploads** - Swipeable guest photo gallery
- **Review System** - Star ratings and text reviews
- **Activity Swapping** - Real-time alternatives

### 12 Signature Experiences
Curated packages and special tours with "Plan My Day Around This" feature

## 📊 Database Contents

- **17 Breakfast Restaurants** (including Main Street Station)
- **16 Markets, Delis & Bakeries**
- **18 Lunch Restaurants**
- **28 Dinner Restaurants** (including Blue Heron, Trillium Winebar)
- **15 Boutique Wineries** (including Equality Vines)
- **41 Activities**
- **12 Signature Experiences**

**Total: 150+ businesses + 12 curated experiences**

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/rio-nido-travel-planner.git
cd rio-nido-travel-planner

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:3000`

### Production Build

```bash
npm run build
npm start
```

## 🌐 Deploy to Vercel

### Option 1: GitHub Integration (Recommended)

1. Push this repository to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel auto-detects Next.js
6. Click "Deploy"
7. Your app is live!

### Option 2: Vercel CLI

```bash
npm i -g vercel
vercel
```

## 📁 Project Structure

```
rio-nido-planner/
├── pages/
│   ├── index.js          # Entry point
│   └── _app.js           # App wrapper
├── components/
│   └── RioNidoTravelPlanner.jsx  # Main component (1,240 lines)
├── data/
│   ├── database-part1-breakfast.js
│   ├── database-part2-markets-shops.js
│   ├── database-part3-lunch.js
│   ├── database-part4-dinner.js
│   ├── database-part5-wineries.js
│   ├── database-part6-activities.js
│   └── database-part7-experiences.js
├── styles/
│   └── globals.css       # Tailwind + custom styles
├── public/               # Static assets
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── next.config.js
└── .gitignore
```

## 🔧 Configuration

### App Settings
Edit `APP_CONFIG` in `components/RioNidoTravelPlanner.jsx`:

```javascript
const APP_CONFIG = {
  hotelName: 'Rio Nido Lodge',
  subtitle: 'Our gift to you; a curated local experience',
  signatureHeader: 'or plan your day around a signature experience',
  googleSheetsUrl: '', // Your Google Apps Script URL
  maxPhotosPerBusiness: 10
};
```

### Google Sheets Integration (Optional)

1. Create a Google Sheet for tracking reviews/redemptions
2. Add the Google Apps Script from `DEPLOYMENT-README.md`
3. Deploy as Web App
4. Add the URL to `APP_CONFIG.googleSheetsUrl`

## 🎨 Customization

### Branding Colors
Edit `tailwind.config.js`:

```javascript
colors: {
  'rio-red': '#7f1d1d',
  'rio-amber': '#fbbf24',
  'rio-stone': '#1c1917',
}
```

### Adding New Businesses
Follow the structure in any database file:

```javascript
{
  id: 'unique-id',
  name: 'Business Name',
  category: 'Dinner',
  zone: 'central',
  location: 'Guerneville',
  // ... see database files for complete structure
}
```

## 🏷️ Technology Stack

- **Framework**: Next.js 14
- **UI**: React 18
- **Styling**: Tailwind CSS 3.4
- **Icons**: Lucide React
- **Deployment**: Vercel

## 📱 Mobile Responsive

The application is fully responsive with:
- Flexible grid layouts
- Touch-friendly buttons
- Swipeable photo galleries
- Optimized for all screen sizes

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is proprietary to Rio Nido Lodge. All rights reserved.

## 🙏 Acknowledgments

- Powered by **TravelSpring**
- Supporting local Russian River Valley businesses
- Built with love for the Guerneville community

---

**Ready to deploy? Push to GitHub and connect to Vercel for instant deployment!** 🚀
