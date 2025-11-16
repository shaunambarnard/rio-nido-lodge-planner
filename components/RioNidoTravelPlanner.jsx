// Rio Nido Lodge Travel Planner - Complete Production Build
// Imports all 7 database parts and implements full feature set
// Ready for deployment to Vercel/GitHub

import React, { useState, useEffect, useMemo } from 'react';
import Head from 'next/head';
import { 
  Calendar, MapPin, Clock, DollarSign, Star, ChevronRight, ChevronLeft, 
  Search, X, RefreshCw, Navigation, Gift, Camera, Check, Phone, 
  ExternalLink, Info, Wine, Coffee, Utensils, TreePine, Waves, 
  Sparkles, Users, ArrowRight, Upload, Heart, Mail, MessageSquare,
  Download, Printer, Send
} from 'lucide-react';

// Import all database parts
import breakfastRestaurants from '../data/database-part1-breakfast';
import marketsAndShops from '../data/database-part2-markets-shops';
import lunchRestaurants from '../data/database-part3-lunch';
import dinnerRestaurants from '../data/database-part4-dinner';
import wineries from '../data/database-part5-wineries';
import activities from '../data/database-part6-activities';
import signatureExperiences from '../data/database-part7-experiences';

// App Configuration
const APP_CONFIG = {
  hotelName: 'Rio Nido Lodge',
  subtitle: 'Our gift to you; a curated local experience',
  signatureHeader: 'or plan your day around a signature experience',
  googleSheetsUrl: '', // Add your Google Apps Script URL here
  maxPhotosPerBusiness: 10
};

// Zone routing configuration with drive times
const ZONE_ROUTING = {
  central: { name: 'Central (Guerneville/Rio Nido)', order: 1, color: 'amber' },
  north: { name: 'North (Forestville)', order: 2, color: 'green' },
  south: { name: 'South (Sebastopol)', order: 3, color: 'blue' },
  healdsburg: { name: 'Healdsburg', order: 4, color: 'purple' },
  occidental: { name: 'Occidental', order: 5, color: 'rose' },
  coast: { name: 'Coast (Bodega Bay/Jenner)', order: 6, color: 'cyan' }
};

const ZONE_DRIVE_TIMES = {
  'central-north': '10 min',
  'central-south': '25 min',
  'central-healdsburg': '30 min',
  'central-occidental': '20 min',
  'central-coast': '35 min',
  'north-south': '15 min',
  'north-healdsburg': '20 min',
  'north-coast': '40 min',
  'south-healdsburg': '25 min',
  'south-occidental': '15 min',
  'south-coast': '30 min',
  'occidental-coast': '25 min',
  'healdsburg-coast': '45 min'
};

// Combine all businesses into single searchable database
const getAllBusinesses = () => [
  ...breakfastRestaurants,
  ...marketsAndShops,
  ...lunchRestaurants,
  ...dinnerRestaurants,
  ...wineries,
  ...activities
];

const RioNidoTravelPlanner = () => {
  // Core state
  const [guestName, setGuestName] = useState('');
  const [startDate, setStartDate] = useState('');
  const [numDays, setNumDays] = useState(1);
  const [selectedInterests, setSelectedInterests] = useState([]);
  const [budgetLevel, setBudgetLevel] = useState('moderate');
  const [includeSweets, setIncludeSweets] = useState(true);
  const [includeMarkets, setIncludeMarkets] = useState(true);
  
  // Itinerary state
  const [generatedItinerary, setGeneratedItinerary] = useState([]);
  const [currentDayView, setCurrentDayView] = useState(0);
  
  // Modal states
  const [showLocalInsiderModal, setShowLocalInsiderModal] = useState(false);
  const [selectedBusiness, setSelectedBusiness] = useState(null);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewingBusiness, setReviewingBusiness] = useState(null);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [showSignatureModal, setShowSignatureModal] = useState(false);
  const [selectedExperience, setSelectedExperience] = useState(null);
  const [showPhotoUpload, setShowPhotoUpload] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);
  
  // Photo upload state
  const [uploadedPhotos, setUploadedPhotos] = useState({});
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  
  // Events calendar state
  const [hotelEvents, setHotelEvents] = useState([]);
  
  // Redemption and review tracking
  const [redemptions, setRedemptions] = useState({});
  const [reviews, setReviews] = useState({});
  
  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [searchZone, setSearchZone] = useState('all');
  const [searchCategory, setSearchCategory] = useState('all');
  const [signatureFilter, setSignatureFilter] = useState('all');

  // Interest options with icons
  const interestOptions = [
    { id: 'wine', label: 'Wine Tasting', icon: Wine },
    { id: 'dining', label: 'Dining', icon: Utensils },
    { id: 'shopping', label: 'Shopping', icon: Gift },
    { id: 'nature', label: 'Nature & Hiking', icon: TreePine },
    { id: 'wellness', label: 'Spa & Wellness', icon: Sparkles },
    { id: 'coastal', label: 'Coastal Adventures', icon: Waves }
  ];

  // Budget options with per-person dollar amounts
  const budgetOptions = [
    { id: 'budget', label: '$50-100/person', symbol: '$', minPrice: 50, maxPrice: 100 },
    { id: 'moderate', label: '$100-200/person', symbol: '$$', minPrice: 100, maxPrice: 200 },
    { id: 'upscale', label: '$200+/person', symbol: '$$$', minPrice: 200, maxPrice: 500 }
  ];

  // Get day of week from date string
  const getDayOfWeek = (dateString) => {
    const date = new Date(dateString);
    const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    return days[date.getDay()];
  };

  // Check if business is open on given day
  const isOpenOnDay = (business, dayOfWeek) => {
    if (!business.hoursDetail || !business.hoursDetail.days) return true;
    return business.hoursDetail.days.includes(dayOfWeek);
  };

  // Get drive time between zones
  const getDriveTime = (zone1, zone2) => {
    if (zone1 === zone2) return null;
    const key1 = `${zone1}-${zone2}`;
    const key2 = `${zone2}-${zone1}`;
    return ZONE_DRIVE_TIMES[key1] || ZONE_DRIVE_TIMES[key2] || '~30 min';
  };

  // Match business price to selected budget level
  const matchesBudget = (business) => {
    const priceMap = {
      '$': 'budget',
      '$$': 'moderate',
      '$$$': 'upscale',
      '$$$$': 'upscale' // $$$$ maps to upscale ($200+)
    };
    
    const businessBudget = priceMap[business.price] || 'moderate';
    
    // Allow businesses at or below the selected budget level
    const budgetHierarchy = ['budget', 'moderate', 'upscale'];
    const selectedIndex = budgetHierarchy.indexOf(budgetLevel);
    const businessIndex = budgetHierarchy.indexOf(businessBudget);
    
    // Include businesses at selected level, and optionally one level below for variety
    return businessIndex <= selectedIndex;
  };

  // Match activity/business to selected interests
  const matchesInterests = (business, interests) => {
    if (interests.length === 0) return true;
    
    return interests.some(interest => {
      switch (interest) {
        case 'wine':
          return business.category === 'Winery' || 
                 business.wineTypes || 
                 business.name?.toLowerCase().includes('wine');
        case 'dining':
          return ['Breakfast', 'Lunch', 'Dinner'].includes(business.category) ||
                 business.mealTypes?.length > 0;
        case 'shopping':
          return business.category === 'Market' || 
                 business.category?.includes('Shop') ||
                 business.name?.toLowerCase().includes('market') ||
                 business.name?.toLowerCase().includes('shop');
        case 'nature':
          return business.category?.toLowerCase().includes('hik') ||
                 business.category?.toLowerCase().includes('nature') ||
                 business.category?.toLowerCase().includes('park') ||
                 business.tags?.includes('nature') ||
                 business.tags?.includes('hiking');
        case 'wellness':
          return business.category?.toLowerCase().includes('spa') ||
                 business.category?.toLowerCase().includes('wellness') ||
                 business.tags?.includes('wellness') ||
                 business.tags?.includes('spa');
        case 'coastal':
          return business.zone === 'coast' ||
                 business.location?.toLowerCase().includes('bodega') ||
                 business.location?.toLowerCase().includes('jenner') ||
                 business.tags?.includes('coastal') ||
                 business.tags?.includes('beach');
        default:
          return business.category?.toLowerCase().includes(interest) ||
                 business.tags?.includes(interest);
      }
    });
  };

  // Smart routing algorithm - prevents backtracking
  const optimizeRoute = (stops) => {
    if (stops.length <= 1) return stops;
    
    // Group by zone
    const byZone = {};
    stops.forEach(stop => {
      if (!byZone[stop.zone]) byZone[stop.zone] = [];
      byZone[stop.zone].push(stop);
    });
    
    // Order zones by geographic proximity (start from central)
    const zoneOrder = ['central', 'north', 'south', 'occidental', 'coast', 'healdsburg'];
    const orderedStops = [];
    
    zoneOrder.forEach(zone => {
      if (byZone[zone]) {
        orderedStops.push(...byZone[zone]);
      }
    });
    
    return orderedStops;
  };

  // Generate itinerary based on preferences
  const generateItinerary = () => {
    if (!startDate) {
      alert('Please select a start date');
      return;
    }

    const allBusinesses = getAllBusinesses();
    const days = [];
    const usedBusinessIds = new Set();

    for (let dayNum = 0; dayNum < numDays; dayNum++) {
      const currentDate = new Date(startDate);
      currentDate.setDate(currentDate.getDate() + dayNum);
      const dayOfWeek = getDayOfWeek(currentDate.toISOString());
      const dayName = currentDate.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });

      const dayPlan = {
        date: dayName,
        dayOfWeek,
        stops: []
      };

      // BREAKFAST - Priority: Graze brunch on Fri-Sun, then others
      const breakfastOptions = breakfastRestaurants.filter(b => 
        isOpenOnDay(b, dayOfWeek) && !usedBusinessIds.has(b.id) && matchesBudget(b)
      );
      
      // Check for Graze brunch priority
      const grazeBreakfast = breakfastOptions.find(b => b.isPriority && b.id.includes('graze'));
      let breakfast;
      
      if (grazeBreakfast && ['friday', 'saturday', 'sunday'].includes(dayOfWeek)) {
        breakfast = grazeBreakfast;
      } else {
        breakfast = breakfastOptions.find(b => !b.isPriority) || breakfastOptions[0];
      }
      
      if (breakfast) {
        dayPlan.stops.push({ ...breakfast, timeSlot: 'breakfast', alternatives: breakfastOptions.filter(b => b.id !== breakfast.id).slice(0, 4) });
        usedBusinessIds.add(breakfast.id);
      }

      // MORNING ACTIVITY (based on interests)
      // Priority: Wine → Winery, Shopping → Market, Nature/Wellness/Coastal → Activity
      if (selectedInterests.includes('wine')) {
        const wineryOptions = wineries.filter(w => 
          isOpenOnDay(w, dayOfWeek) && !usedBusinessIds.has(w.id) && matchesBudget(w)
        );
        if (wineryOptions.length > 0) {
          const winery = wineryOptions[Math.floor(Math.random() * Math.min(3, wineryOptions.length))];
          dayPlan.stops.push({ ...winery, timeSlot: 'morning', alternatives: wineryOptions.filter(w => w.id !== winery.id).slice(0, 4) });
          usedBusinessIds.add(winery.id);
        }
      } else if (selectedInterests.includes('shopping')) {
        const shopOptions = marketsAndShops.filter(s => 
          isOpenOnDay(s, dayOfWeek) && !usedBusinessIds.has(s.id) && matchesBudget(s)
        );
        if (shopOptions.length > 0) {
          const shop = shopOptions[Math.floor(Math.random() * Math.min(3, shopOptions.length))];
          dayPlan.stops.push({ ...shop, timeSlot: 'morning', alternatives: shopOptions.filter(s => s.id !== shop.id).slice(0, 4) });
          usedBusinessIds.add(shop.id);
        }
      } else if (selectedInterests.includes('coastal')) {
        // Prioritize coastal zone activities
        const coastalOptions = activities.filter(a => 
          isOpenOnDay(a, dayOfWeek) && !usedBusinessIds.has(a.id) && matchesBudget(a) &&
          (a.zone === 'coast' || a.location?.toLowerCase().includes('bodega') || a.location?.toLowerCase().includes('jenner'))
        );
        if (coastalOptions.length > 0) {
          const coastal = coastalOptions[Math.floor(Math.random() * Math.min(3, coastalOptions.length))];
          dayPlan.stops.push({ ...coastal, timeSlot: 'morning', alternatives: coastalOptions.filter(c => c.id !== coastal.id).slice(0, 4) });
          usedBusinessIds.add(coastal.id);
        }
      } else {
        // Nature, Wellness, or general activities
        const activityOptions = activities.filter(a => 
          isOpenOnDay(a, dayOfWeek) && !usedBusinessIds.has(a.id) && matchesBudget(a) &&
          matchesInterests(a, selectedInterests)
        );
        if (activityOptions.length > 0) {
          const activity = activityOptions[Math.floor(Math.random() * Math.min(3, activityOptions.length))];
          dayPlan.stops.push({ ...activity, timeSlot: 'morning', alternatives: activityOptions.filter(a => a.id !== activity.id).slice(0, 4) });
          usedBusinessIds.add(activity.id);
        }
      }

      // LUNCH
      const lunchOptions = lunchRestaurants.filter(l => 
        isOpenOnDay(l, dayOfWeek) && !usedBusinessIds.has(l.id) && matchesBudget(l)
      );
      if (lunchOptions.length > 0) {
        const lunch = lunchOptions[Math.floor(Math.random() * Math.min(5, lunchOptions.length))];
        dayPlan.stops.push({ ...lunch, timeSlot: 'lunch', alternatives: lunchOptions.filter(l => l.id !== lunch.id).slice(0, 4) });
        usedBusinessIds.add(lunch.id);
      }

      // AFTERNOON ACTIVITY (prioritize based on interests not yet fulfilled)
      let afternoonOptions = [];
      
      if (selectedInterests.includes('nature') && !dayPlan.stops.some(s => matchesInterests(s, ['nature']))) {
        afternoonOptions = activities.filter(a => 
          isOpenOnDay(a, dayOfWeek) && !usedBusinessIds.has(a.id) && matchesBudget(a) &&
          matchesInterests(a, ['nature'])
        );
      } else if (selectedInterests.includes('wellness') && !dayPlan.stops.some(s => matchesInterests(s, ['wellness']))) {
        afternoonOptions = activities.filter(a => 
          isOpenOnDay(a, dayOfWeek) && !usedBusinessIds.has(a.id) && matchesBudget(a) &&
          matchesInterests(a, ['wellness'])
        );
      } else if (selectedInterests.includes('coastal') && !dayPlan.stops.some(s => s.zone === 'coast')) {
        afternoonOptions = activities.filter(a => 
          isOpenOnDay(a, dayOfWeek) && !usedBusinessIds.has(a.id) && matchesBudget(a) &&
          (a.zone === 'coast' || a.location?.toLowerCase().includes('bodega'))
        );
      } else {
        // General afternoon activity
        afternoonOptions = activities.filter(a => 
          isOpenOnDay(a, dayOfWeek) && !usedBusinessIds.has(a.id) && matchesBudget(a)
        );
      }
      
      if (afternoonOptions.length > 0) {
        const afternoon = afternoonOptions[Math.floor(Math.random() * Math.min(5, afternoonOptions.length))];
        dayPlan.stops.push({ ...afternoon, timeSlot: 'afternoon', alternatives: afternoonOptions.filter(a => a.id !== afternoon.id).slice(0, 4) });
        usedBusinessIds.add(afternoon.id);
      }

      // DINNER - Priority: Graze on Wed-Sun evenings
      const dinnerOptions = dinnerRestaurants.filter(d => 
        isOpenOnDay(d, dayOfWeek) && !usedBusinessIds.has(d.id) && matchesBudget(d)
      );
      
      const grazeDinner = dinnerOptions.find(d => d.isPriority && d.id.includes('graze'));
      let dinner;
      
      if (grazeDinner && ['wednesday', 'thursday', 'friday', 'saturday', 'sunday'].includes(dayOfWeek)) {
        dinner = grazeDinner;
      } else {
        dinner = dinnerOptions[Math.floor(Math.random() * Math.min(5, dinnerOptions.length))];
      }
      
      if (dinner) {
        dayPlan.stops.push({ ...dinner, timeSlot: 'dinner', alternatives: dinnerOptions.filter(d => d.id !== dinner.id).slice(0, 4) });
        usedBusinessIds.add(dinner.id);
      }

      // OPTIONAL: Add Sweet Shop/Bakery (after lunch or afternoon activity)
      if (includeSweets && dayPlan.stops.length >= 3) {
        const sweetOptions = marketsAndShops.filter(s => 
          ['Sweet Shop', 'Bakery'].includes(s.category) &&
          isOpenOnDay(s, dayOfWeek) && !usedBusinessIds.has(s.id) && matchesBudget(s)
        );
        if (sweetOptions.length > 0) {
          const sweet = sweetOptions[Math.floor(Math.random() * Math.min(3, sweetOptions.length))];
          // Insert after lunch (index 2, since breakfast=0, morning=1, lunch=2)
          const insertIndex = Math.min(3, dayPlan.stops.length);
          dayPlan.stops.splice(insertIndex, 0, { ...sweet, timeSlot: 'sweet treat', alternatives: sweetOptions.filter(s => s.id !== sweet.id).slice(0, 4) });
          usedBusinessIds.add(sweet.id);
        }
      }

      // OPTIONAL: Add Market/Deli stop (good for picnic supplies or specialty items)
      if (includeMarkets && dayPlan.stops.length >= 2) {
        const marketOptions = marketsAndShops.filter(m => 
          ['Market', 'Cheese Shop', 'Farm Store', 'Specialty Shop'].includes(m.category) &&
          isOpenOnDay(m, dayOfWeek) && !usedBusinessIds.has(m.id) && matchesBudget(m)
        );
        if (marketOptions.length > 0) {
          const market = marketOptions[Math.floor(Math.random() * Math.min(3, marketOptions.length))];
          // Insert as mid-morning stop (after breakfast)
          const insertIndex = Math.min(1, dayPlan.stops.length);
          dayPlan.stops.splice(insertIndex, 0, { ...market, timeSlot: 'market visit', alternatives: marketOptions.filter(m => m.id !== market.id).slice(0, 4) });
          usedBusinessIds.add(market.id);
        }
      }

      // Optimize route to prevent backtracking
      dayPlan.stops = optimizeRoute(dayPlan.stops);
      days.push(dayPlan);
    }

    setGeneratedItinerary(days);
    setCurrentDayView(0);
  };

  // Swap activity with alternative
  const swapActivity = (dayIndex, stopIndex, newBusiness) => {
    const updatedItinerary = [...generatedItinerary];
    const currentStop = updatedItinerary[dayIndex].stops[stopIndex];
    
    // Move current to alternatives, remove new from alternatives
    const newAlternatives = currentStop.alternatives.filter(a => a.id !== newBusiness.id);
    newAlternatives.unshift({ ...currentStop, alternatives: undefined });
    
    updatedItinerary[dayIndex].stops[stopIndex] = {
      ...newBusiness,
      timeSlot: currentStop.timeSlot,
      alternatives: newAlternatives.slice(0, 4)
    };
    
    // Re-optimize route
    updatedItinerary[dayIndex].stops = optimizeRoute(updatedItinerary[dayIndex].stops);
    setGeneratedItinerary(updatedItinerary);
  };

  // Handle review submission
  const handleReviewSubmit = async (reviewData) => {
    const payload = {
      timestamp: new Date().toISOString(),
      type: 'review',
      businessId: reviewingBusiness.id,
      businessName: reviewingBusiness.name,
      rating: reviewData.rating,
      reviewText: reviewData.text,
      email: reviewData.email,
      phone: reviewData.phone,
      hasPhoto: reviewData.photos?.length > 0
    };

    // Track locally
    setReviews(prev => ({
      ...prev,
      [reviewingBusiness.id]: payload
    }));

    // Send to Google Sheets if configured
    if (APP_CONFIG.googleSheetsUrl) {
      try {
        await fetch(APP_CONFIG.googleSheetsUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      } catch (error) {
        console.log('Review logged locally');
      }
    }

    // Handle photo uploads
    if (reviewData.photos?.length > 0) {
      setUploadedPhotos(prev => ({
        ...prev,
        [reviewingBusiness.id]: [
          ...(prev[reviewingBusiness.id] || []),
          ...reviewData.photos
        ].slice(0, APP_CONFIG.maxPhotosPerBusiness)
      }));
    }
  };

  // Handle redemption tracking
  const handleRedemption = async (business) => {
    const payload = {
      timestamp: new Date().toISOString(),
      type: 'redemption',
      businessId: business.id,
      businessName: business.name,
      category: business.category,
      zone: business.zone
    };

    setRedemptions(prev => ({
      ...prev,
      [business.id]: payload
    }));

    if (APP_CONFIG.googleSheetsUrl) {
      try {
        await fetch(APP_CONFIG.googleSheetsUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      } catch (error) {
        console.log('Redemption logged locally');
      }
    }
  };

  // Generate downloadable itinerary text
  const generateItineraryText = () => {
    let text = `${APP_CONFIG.hotelName} - Your Personalized Itinerary\n`;
    text += `${APP_CONFIG.subtitle}\n\n`;
    
    if (guestName) {
      text += `Prepared for: ${guestName}\n\n`;
    }

    generatedItinerary.forEach((day, dayIndex) => {
      text += `${'='.repeat(50)}\n`;
      text += `DAY ${dayIndex + 1}: ${day.date}\n`;
      text += `${'='.repeat(50)}\n\n`;

      day.stops.forEach((stop, stopIndex) => {
        text += `${stopIndex + 1}. ${stop.timeSlot.toUpperCase()}\n`;
        text += `   ${stop.name}\n`;
        text += `   📍 ${stop.location}\n`;
        text += `   🕐 ${stop.hours}\n`;
        text += `   💰 ${stop.price} | ${stop.cuisine || stop.category}\n`;
        if (stop.phone) {
          text += `   📞 ${stop.phone}\n`;
        }
        if (stop.address) {
          text += `   🏠 ${stop.address}\n`;
        }
        text += `\n   Why We Love It:\n`;
        text += `   ${stop.insiderStory}\n`;
        text += `\n   Local Tip:\n`;
        text += `   ${stop.localSecret}\n`;
        text += `\n${'-'.repeat(50)}\n\n`;
      });
    });

    text += `\nThank you for choosing ${APP_CONFIG.hotelName}!\n`;
    text += `Powered by TravelSpring - Supporting Local Businesses\n`;

    return text;
  };

  // Download itinerary as text file
  const handleDownloadItinerary = () => {
    const text = generateItineraryText();
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${guestName ? guestName.replace(/\s+/g, '_') + '_' : ''}Rio_Nido_Itinerary.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Email itinerary handler
  const handleEmailItinerary = async (email) => {
    const itineraryData = {
      timestamp: new Date().toISOString(),
      type: 'itinerary_email',
      guestName: guestName || 'Guest',
      email: email,
      numDays: numDays,
      itinerary: generatedItinerary.map(day => ({
        date: day.date,
        stops: day.stops.map(s => ({
          name: s.name,
          location: s.location,
          timeSlot: s.timeSlot,
          price: s.price
        }))
      }))
    };

    if (APP_CONFIG.googleSheetsUrl) {
      try {
        await fetch(APP_CONFIG.googleSheetsUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(itineraryData)
        });
      } catch (error) {
        console.log('Email request logged');
      }
    }

    // For now, we'll open a mailto link as a fallback
    const subject = encodeURIComponent(`Your ${APP_CONFIG.hotelName} Itinerary`);
    const body = encodeURIComponent(generateItineraryText());
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    
    setShowEmailModal(false);
  };

  // Search businesses
  const searchResults = useMemo(() => {
    const allBusinesses = getAllBusinesses();
    
    return allBusinesses.filter(business => {
      const matchesQuery = !searchQuery || 
        business.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        business.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        business.cuisine?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        business.category.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesZone = searchZone === 'all' || business.zone === searchZone;
      const matchesCategory = searchCategory === 'all' || business.category === searchCategory;
      
      return matchesQuery && matchesZone && matchesCategory;
    });
  }, [searchQuery, searchZone, searchCategory]);

  // Build itinerary around signature experience
  const planAroundExperience = (experience) => {
    // Set the experience as selected
    setSelectedExperience(experience);
    setShowSignatureModal(false);
    
    // Create a business-like object from the experience for display
    const experienceBusiness = {
      id: experience.id,
      name: experience.name,
      category: experience.experienceType,
      location: experience.zone === 'multi' ? 'Multiple Locations' : ZONE_ROUTING[experience.zone]?.name || experience.zone,
      zone: experience.zone,
      hours: experience.availability || 'By reservation',
      price: experience.price,
      cuisine: experience.experienceType,
      phone: 'Contact Rio Nido Lodge',
      address: 'Rio Nido Lodge, Rio Nido, CA',
      insiderStory: experience.insiderStory,
      insiderTips: experience.experienceHighlights || [],
      localSecret: experience.localSecret || 'Ask about customization options for your group',
      bestFor: experience.bestFor || experience.groupSize,
      isPriority: experience.isExclusive,
      hasPartnership: experience.isExclusive
    };
    
    // Show the experience in the Local Insider modal
    setSelectedBusiness(experienceBusiness);
    setShowLocalInsiderModal(true);
    
    // Show a helpful message
    alert(`"${experience.name}" details are now displayed. To build a complete itinerary, please use the main planner form above with your travel dates. We recommend setting your interests to match this experience's focus.`);
  };

  return (
    <div className="min-h-screen bg-black text-stone-50">
      <Head>
        <title>Rio Nido Lodge Travel Planner</title>
      </Head>
      
      {/* Header */}
      <header className="bg-gradient-to-r from-red-950 via-stone-950 to-red-950 border-b-2 border-amber-400 p-4 md:p-6">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-stone-50 mb-2" style={{ fontFamily: 'cursive' }}>
            {APP_CONFIG.hotelName}
          </h1>
          <p className="text-amber-300 text-lg italic">{APP_CONFIG.subtitle}</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto p-4 md:p-6">
        {/* Planning Form */}
        {generatedItinerary.length === 0 && (
          <div className="bg-gradient-to-br from-red-950 to-stone-950 border-2 border-amber-400 rounded-2xl p-6 md:p-8 mb-8">
            <h2 className="text-2xl font-bold text-amber-300 mb-6">Plan Your Perfect Day</h2>
            
            {/* Guest Name */}
            <div className="mb-6">
              <label className="block text-stone-300 mb-2 font-semibold">Your Name (Optional)</label>
              <input
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Enter your name for a personalized itinerary"
                className="w-full md:w-auto bg-black/50 border-2 border-red-800 rounded-lg p-3 text-stone-50 placeholder-stone-500 focus:border-amber-400 focus:outline-none"
              />
            </div>
            
            {/* Date Selection */}
            <div className="mb-6">
              <label className="block text-stone-300 mb-2 font-semibold">Start Date</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full md:w-auto bg-black/50 border-2 border-red-800 rounded-lg p-3 text-stone-50 focus:border-amber-400 focus:outline-none"
              />
            </div>

            {/* Number of Days */}
            <div className="mb-6">
              <label className="block text-stone-300 mb-2 font-semibold">Number of Days</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map(num => (
                  <button
                    key={num}
                    onClick={() => setNumDays(num)}
                    className={`px-4 py-2 rounded-lg border-2 transition-all ${
                      numDays === num
                        ? 'bg-amber-400 text-black border-amber-400 font-bold'
                        : 'bg-black/50 text-stone-300 border-red-800 hover:border-amber-400'
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>

            {/* Interests */}
            <div className="mb-6">
              <label className="block text-stone-300 mb-2 font-semibold">Your Interests</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {interestOptions.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    onClick={() => {
                      setSelectedInterests(prev =>
                        prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
                      );
                    }}
                    className={`flex items-center gap-2 p-3 rounded-lg border-2 transition-all ${
                      selectedInterests.includes(id)
                        ? 'bg-amber-400/20 border-amber-400 text-amber-300'
                        : 'bg-black/50 border-red-800 text-stone-300 hover:border-amber-400'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-sm">{label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Budget */}
            <div className="mb-6">
              <label className="block text-stone-300 mb-2 font-semibold">Budget Level (per person)</label>
              <div className="flex flex-wrap gap-2">
                {budgetOptions.map(({ id, label }) => (
                  <button
                    key={id}
                    onClick={() => setBudgetLevel(id)}
                    className={`px-4 py-2 rounded-lg border-2 transition-all ${
                      budgetLevel === id
                        ? 'bg-amber-400 text-black border-amber-400 font-bold'
                        : 'bg-black/50 text-stone-300 border-red-800 hover:border-amber-400'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Toggles */}
            <div className="mb-6 flex flex-wrap gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeSweets}
                  onChange={(e) => setIncludeSweets(e.target.checked)}
                  className="w-5 h-5 rounded bg-black/50 border-red-800 text-amber-400 focus:ring-amber-400"
                />
                <span className="text-stone-300">Include Bakeries & Sweet Shops</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeMarkets}
                  onChange={(e) => setIncludeMarkets(e.target.checked)}
                  className="w-5 h-5 rounded bg-black/50 border-red-800 text-amber-400 focus:ring-amber-400"
                />
                <span className="text-stone-300">Include Markets & Delis</span>
              </label>
            </div>

            {/* Generate Button */}
            <button
              onClick={generateItinerary}
              className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black font-bold py-4 rounded-xl text-lg transition-all transform hover:scale-105 shadow-lg"
            >
              Generate My Itinerary
            </button>

            {/* Signature Experiences Section */}
            <div className="mt-8 pt-8 border-t border-stone-700">
              <h3 className="text-xl text-amber-300 italic mb-4">{APP_CONFIG.signatureHeader}</h3>
              <button
                onClick={() => setShowSignatureModal(true)}
                className="w-full bg-gradient-to-r from-red-900 to-red-800 hover:from-red-800 hover:to-red-700 text-stone-50 font-semibold py-3 rounded-xl border border-amber-400/50 transition-all"
              >
                <Sparkles className="inline w-5 h-5 mr-2" />
                Browse Signature Experiences
              </button>
            </div>
          </div>
        )}

        {/* Generated Itinerary Display */}
        {generatedItinerary.length > 0 && (
          <div className="space-y-6">
            {/* Day Navigation */}
            {numDays > 1 && (
              <div className="flex items-center justify-center gap-4 mb-6">
                <button
                  onClick={() => setCurrentDayView(Math.max(0, currentDayView - 1))}
                  disabled={currentDayView === 0}
                  className="p-2 bg-red-900 rounded-lg disabled:opacity-50"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <span className="text-xl font-bold text-amber-300">
                  Day {currentDayView + 1} of {numDays}
                </span>
                <button
                  onClick={() => setCurrentDayView(Math.min(numDays - 1, currentDayView + 1))}
                  disabled={currentDayView === numDays - 1}
                  className="p-2 bg-red-900 rounded-lg disabled:opacity-50"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
            )}

            {/* Current Day */}
            <div className="bg-gradient-to-br from-red-950 to-stone-950 border-2 border-amber-400 rounded-2xl p-6">
              <h3 className="text-2xl font-bold text-amber-300 mb-4">
                {guestName ? `${guestName}'s Itinerary - ` : ''}{generatedItinerary[currentDayView]?.date}
              </h3>

              {/* Route Visualization */}
              <div className="mb-6 p-3 md:p-4 bg-black/30 rounded-xl overflow-x-auto">
                <div className="flex items-center justify-start md:justify-center gap-2 text-xs md:text-sm min-w-max">
                  {generatedItinerary[currentDayView]?.stops.map((stop, idx) => (
                    <React.Fragment key={stop.id}>
                      <span className="bg-amber-400/20 text-amber-300 px-2 md:px-3 py-1 rounded-full whitespace-nowrap">
                        {stop.location}
                      </span>
                      {idx < generatedItinerary[currentDayView].stops.length - 1 && (
                        <span className="text-stone-400 flex items-center flex-shrink-0">
                          <ArrowRight className="w-3 h-3 md:w-4 md:h-4 mx-1" />
                          <span className="text-xs whitespace-nowrap">
                            {getDriveTime(stop.zone, generatedItinerary[currentDayView].stops[idx + 1].zone)}
                          </span>
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* Stops */}
              <div className="space-y-4">
                {generatedItinerary[currentDayView]?.stops.map((stop, stopIndex) => (
                  <div
                    key={stop.id}
                    className="bg-black/40 border border-red-800 rounded-xl p-4 hover:border-amber-400 transition-all"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <span className="text-xs text-amber-400 uppercase tracking-wider font-semibold">
                          {stop.timeSlot}
                        </span>
                        <h4 className="text-xl font-bold text-stone-50">{stop.name}</h4>
                        <p className="text-stone-400 text-sm">
                          <MapPin className="inline w-4 h-4 mr-1" />
                          {stop.location} • {stop.cuisine || stop.category}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="text-amber-300 font-bold">{stop.price}</span>
                        {stop.isPriority && (
                          <span className="block text-xs text-amber-400 mt-1">
                            <Star className="inline w-3 h-3 mr-1" />
                            On-Site
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => {
                          setSelectedBusiness(stop);
                          setShowLocalInsiderModal(true);
                        }}
                        className="flex items-center gap-1 px-3 py-2 bg-amber-400/20 text-amber-300 rounded-lg hover:bg-amber-400/30 transition-all text-sm active:scale-95"
                      >
                        <Info className="w-4 h-4" />
                        <span className="hidden xs:inline">Local</span> Insider
                      </button>

                      {stop.hasPartnership && (
                        <button
                          onClick={() => handleRedemption(stop)}
                          className={`flex items-center gap-1 px-3 py-2 rounded-lg transition-all text-sm active:scale-95 ${
                            redemptions[stop.id]
                              ? 'bg-green-600 text-white'
                              : 'bg-red-900 text-stone-200 hover:bg-red-800'
                          }`}
                        >
                          {redemptions[stop.id] ? (
                            <>
                              <Check className="w-4 h-4" />
                              Redeemed
                            </>
                          ) : (
                            <>
                              <Gift className="w-4 h-4" />
                              Offer
                            </>
                          )}
                        </button>
                      )}

                      <button
                        onClick={() => {
                          setReviewingBusiness(stop);
                          setShowReviewModal(true);
                        }}
                        className="flex items-center gap-1 px-3 py-2 bg-stone-700 text-stone-200 rounded-lg hover:bg-stone-600 transition-all text-sm active:scale-95"
                      >
                        <MessageSquare className="w-4 h-4" />
                        Review
                      </button>

                      {/* Swap/Rotate Button - Direct rotation through alternatives */}
                      {stop.alternatives?.length > 0 && (
                        <button
                          onClick={() => {
                            // Rotate to next alternative
                            const nextAlt = stop.alternatives[0];
                            swapActivity(currentDayView, stopIndex, nextAlt);
                          }}
                          className="flex items-center gap-1 px-3 py-2 bg-stone-800 text-stone-300 rounded-lg hover:bg-stone-700 transition-all text-sm active:scale-95"
                        >
                          <RefreshCw className="w-4 h-4" />
                          <span className="hidden sm:inline">Swap</span> ({stop.alternatives.length})
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 md:flex md:flex-wrap gap-3 md:gap-4 justify-center">
              <button
                onClick={() => setShowEmailModal(true)}
                className="flex items-center justify-center gap-2 px-4 md:px-6 py-3 bg-amber-500 text-black font-semibold rounded-xl hover:bg-amber-400 transition-all active:scale-95"
              >
                <Send className="w-5 h-5" />
                <span className="hidden sm:inline">Email</span> Itinerary
              </button>
              <button
                onClick={handleDownloadItinerary}
                className="flex items-center justify-center gap-2 px-4 md:px-6 py-3 bg-green-600 text-stone-50 rounded-xl hover:bg-green-500 transition-all active:scale-95"
              >
                <Download className="w-5 h-5" />
                Download
              </button>
              <button
                onClick={() => window.print()}
                className="flex items-center justify-center gap-2 px-4 md:px-6 py-3 bg-blue-600 text-stone-50 rounded-xl hover:bg-blue-500 transition-all active:scale-95"
              >
                <Printer className="w-5 h-5" />
                Print
              </button>
              <button
                onClick={() => setShowSearchModal(true)}
                className="flex items-center justify-center gap-2 px-4 md:px-6 py-3 bg-red-900 text-stone-50 rounded-xl hover:bg-red-800 transition-all active:scale-95"
              >
                <Search className="w-5 h-5" />
                Search
              </button>
              <button
                onClick={() => setGeneratedItinerary([])}
                className="col-span-2 md:col-span-1 flex items-center justify-center gap-2 px-4 md:px-6 py-3 bg-stone-700 text-stone-50 rounded-xl hover:bg-stone-600 transition-all active:scale-95"
              >
                <RefreshCw className="w-5 h-5" />
                Start Over
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Local Insider Modal */}
      {showLocalInsiderModal && selectedBusiness && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-gradient-to-br from-red-950 to-stone-950 border-2 border-amber-300 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-gradient-to-r from-red-950 to-stone-950 p-4 border-b border-amber-300 flex justify-between items-center">
              <h3 className="text-2xl font-bold text-amber-300">Local Insider</h3>
              <button
                onClick={() => setShowLocalInsiderModal(false)}
                className="p-2 hover:bg-white/10 rounded-lg"
              >
                <X className="w-6 h-6 text-stone-50" />
              </button>
            </div>

            <div className="p-6">
              <h4 className="text-2xl font-bold text-stone-50 mb-2">{selectedBusiness.name}</h4>
              <p className="text-amber-300 mb-2">
                <MapPin className="inline w-4 h-4 mr-1" />
                {selectedBusiness.location} • {selectedBusiness.hours}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="text-sm bg-amber-400/20 text-amber-300 px-3 py-1 rounded-full">
                  {selectedBusiness.price}
                </span>
                <span className="text-sm bg-stone-700 text-stone-300 px-3 py-1 rounded-full">
                  {selectedBusiness.cuisine || selectedBusiness.category}
                </span>
                {selectedBusiness.isPriority && (
                  <span className="text-sm bg-red-900/50 text-red-300 px-3 py-1 rounded-full flex items-center gap-1">
                    <Star className="w-3 h-3" />
                    On-Site Partner
                  </span>
                )}
              </div>

              {/* Photo Gallery */}
              {uploadedPhotos[selectedBusiness.id]?.length > 0 && (
                <div className="mb-6">
                  <div className="relative h-48 bg-black/50 rounded-xl overflow-hidden">
                    <img
                      src={uploadedPhotos[selectedBusiness.id][currentPhotoIndex]}
                      alt="Guest photo"
                      className="w-full h-full object-cover"
                    />
                    {uploadedPhotos[selectedBusiness.id].length > 1 && (
                      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
                        {uploadedPhotos[selectedBusiness.id].map((_, idx) => (
                          <button
                            key={idx}
                            onClick={() => setCurrentPhotoIndex(idx)}
                            className={`w-2 h-2 rounded-full ${
                              idx === currentPhotoIndex ? 'bg-amber-400' : 'bg-stone-500'
                            }`}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Insider Story */}
              <div className="bg-amber-400/10 border border-amber-400/30 rounded-xl p-4 mb-6">
                <h5 className="text-amber-300 font-semibold mb-2 flex items-center gap-2">
                  <Heart className="w-5 h-5" />
                  The Story
                </h5>
                <p className="text-stone-300 leading-relaxed">{selectedBusiness.insiderStory}</p>
              </div>

              {/* Insider Tips */}
              <div className="mb-6">
                <h5 className="text-stone-50 font-semibold mb-3">What Locals Know</h5>
                <ul className="space-y-2">
                  {selectedBusiness.insiderTips?.map((tip, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-stone-300">
                      <Check className="w-4 h-4 text-amber-400 mt-1 flex-shrink-0" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Local Secret */}
              <div className="bg-red-900/30 border border-red-800 rounded-xl p-4 mb-6">
                <h5 className="text-red-300 font-semibold mb-2 flex items-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  Local Secret
                </h5>
                <p className="text-stone-300 italic">{selectedBusiness.localSecret}</p>
              </div>

              {/* Best For */}
              <div className="bg-stone-800/50 rounded-xl p-4">
                <h5 className="text-stone-50 font-semibold mb-2">Best For</h5>
                <p className="text-stone-300">{selectedBusiness.bestFor}</p>
              </div>

              {/* Contact Info */}
              <div className="mt-6 pt-6 border-t border-stone-700">
                <div className="flex flex-wrap gap-3">
                  <a
                    href={`tel:${selectedBusiness.phone}`}
                    className="flex items-center gap-2 px-4 py-2 bg-amber-400 text-black rounded-lg font-semibold hover:bg-amber-300 transition-all"
                  >
                    <Phone className="w-4 h-4" />
                    Call
                  </a>
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(selectedBusiness.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-stone-700 text-stone-50 rounded-lg hover:bg-stone-600 transition-all"
                  >
                    <Navigation className="w-4 h-4" />
                    Directions
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Review Modal */}
      {showReviewModal && reviewingBusiness && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-gradient-to-br from-red-950 to-stone-950 border-2 border-amber-300 rounded-2xl max-w-md w-full">
            <div className="p-4 border-b border-amber-300 flex justify-between items-center">
              <h3 className="text-xl font-bold text-amber-300">Share Your Experience</h3>
              <button
                onClick={() => setShowReviewModal(false)}
                className="p-2 hover:bg-white/10 rounded-lg"
              >
                <X className="w-6 h-6 text-stone-50" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.target);
                handleReviewSubmit({
                  rating: parseInt(formData.get('rating')),
                  text: formData.get('reviewText'),
                  email: formData.get('email'),
                  phone: formData.get('phone'),
                  photos: []
                });
                setShowReviewModal(false);
              }}
              className="p-6 space-y-4"
            >
              <div>
                <label className="block text-stone-300 mb-2">Rating</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map(num => (
                    <label key={num} className="cursor-pointer">
                      <input
                        type="radio"
                        name="rating"
                        value={num}
                        className="sr-only peer"
                        required
                      />
                      <Star className="w-8 h-8 text-stone-600 peer-checked:text-amber-400 peer-checked:fill-amber-400 hover:text-amber-300" />
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-stone-300 mb-2">Your Review (Optional)</label>
                <textarea
                  name="reviewText"
                  rows={4}
                  className="w-full bg-black/50 border border-red-800 rounded-lg p-3 text-stone-50 focus:border-amber-400 focus:outline-none"
                  placeholder="Tell us about your experience..."
                />
              </div>

              <div>
                <label className="block text-stone-300 mb-2">Email (Optional)</label>
                <input
                  type="email"
                  name="email"
                  className="w-full bg-black/50 border border-red-800 rounded-lg p-3 text-stone-50 focus:border-amber-400 focus:outline-none"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-stone-300 mb-2">Phone (Optional)</label>
                <input
                  type="tel"
                  name="phone"
                  className="w-full bg-black/50 border border-red-800 rounded-lg p-3 text-stone-50 focus:border-amber-400 focus:outline-none"
                  placeholder="(555) 555-5555"
                />
              </div>

              <div>
                <label className="block text-stone-300 mb-2">
                  <Camera className="inline w-4 h-4 mr-2" />
                  Upload Photos (Optional)
                </label>
                <input
                  type="file"
                  name="photos"
                  accept="image/*"
                  multiple
                  onChange={(e) => {
                    const files = Array.from(e.target.files);
                    if (files.length > 0) {
                      files.forEach(file => {
                        const reader = new FileReader();
                        reader.onload = (event) => {
                          setUploadedPhotos(prev => ({
                            ...prev,
                            [reviewingBusiness.id]: [
                              ...(prev[reviewingBusiness.id] || []),
                              event.target.result
                            ].slice(0, APP_CONFIG.maxPhotosPerBusiness)
                          }));
                        };
                        reader.readAsDataURL(file);
                      });
                    }
                  }}
                  className="w-full bg-black/50 border border-red-800 rounded-lg p-3 text-stone-50 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-amber-400 file:text-black file:font-semibold hover:file:bg-amber-300"
                />
                <p className="text-xs text-stone-500 mt-1">Max {APP_CONFIG.maxPhotosPerBusiness} photos per business</p>
              </div>

              <button
                type="submit"
                className="w-full bg-amber-400 text-black font-bold py-3 rounded-xl hover:bg-amber-300 transition-all"
              >
                Submit Review
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Search Modal */}
      {showSearchModal && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-gradient-to-br from-red-950 to-stone-950 border-2 border-amber-300 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="sticky top-0 bg-gradient-to-r from-red-950 to-stone-950 p-4 border-b border-amber-300">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-2xl font-bold text-amber-300">Search All Experiences</h3>
                <button
                  onClick={() => setShowSearchModal(false)}
                  className="p-2 hover:bg-white/10 rounded-lg"
                >
                  <X className="w-6 h-6 text-stone-50" />
                </button>
              </div>

              <div className="space-y-3">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by name, location, or cuisine..."
                  className="w-full bg-black/50 border border-red-800 rounded-lg p-3 text-stone-50 focus:border-amber-400 focus:outline-none"
                />

                <div className="flex flex-wrap gap-3">
                  <select
                    value={searchZone}
                    onChange={(e) => setSearchZone(e.target.value)}
                    className="bg-black/50 border border-red-800 rounded-lg p-2 text-stone-50 focus:border-amber-400 focus:outline-none"
                  >
                    <option value="all">All Zones</option>
                    {Object.entries(ZONE_ROUTING).map(([key, { name }]) => (
                      <option key={key} value={key}>{name}</option>
                    ))}
                  </select>

                  <select
                    value={searchCategory}
                    onChange={(e) => setSearchCategory(e.target.value)}
                    className="bg-black/50 border border-red-800 rounded-lg p-2 text-stone-50 focus:border-amber-400 focus:outline-none"
                  >
                    <option value="all">All Categories</option>
                    <optgroup label="Dining">
                      <option value="Breakfast">Breakfast</option>
                      <option value="Lunch">Lunch</option>
                      <option value="Dinner">Dinner</option>
                    </optgroup>
                    <optgroup label="Wine">
                      <option value="Winery">Winery</option>
                    </optgroup>
                    <optgroup label="Markets & Shops">
                      <option value="Market">Market</option>
                      <option value="Sweet Shop">Sweet Shop</option>
                      <option value="Bakery">Bakery</option>
                      <option value="Cheese Shop">Cheese Shop</option>
                      <option value="Farm Store">Farm Store</option>
                      <option value="Specialty Shop">Specialty Shop</option>
                    </optgroup>
                    <optgroup label="Activities">
                      <option value="Hiking & Nature">Hiking & Nature</option>
                      <option value="Spa & Wellness">Spa & Wellness</option>
                      <option value="Water Activity">Water Activity</option>
                      <option value="Beach">Beach</option>
                      <option value="Farmers Market">Farmers Market</option>
                      <option value="Shopping District">Shopping District</option>
                      <option value="Scenic Drive">Scenic Drive</option>
                      <option value="Horseback Riding">Horseback Riding</option>
                      <option value="Art & Culture">Art & Culture</option>
                      <option value="Museum">Museum</option>
                      <option value="Entertainment">Entertainment</option>
                      <option value="Adventure">Adventure</option>
                    </optgroup>
                  </select>
                </div>
              </div>
            </div>

            <div className="p-4 overflow-y-auto max-h-[60vh]">
              <p className="text-stone-400 mb-4">{searchResults.length} results found</p>
              <div className="grid gap-3">
                {searchResults.slice(0, 20).map(business => (
                  <div
                    key={business.id}
                    className="bg-black/40 border border-stone-700 rounded-lg p-3 hover:border-amber-400 transition-all cursor-pointer"
                    onClick={() => {
                      setSelectedBusiness(business);
                      setShowLocalInsiderModal(true);
                      setShowSearchModal(false);
                    }}
                  >
                    <div className="flex justify-between">
                      <div>
                        <h4 className="font-semibold text-stone-50">{business.name}</h4>
                        <p className="text-sm text-stone-400">
                          {business.location} • {business.category} • {business.price}
                        </p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-amber-400" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Signature Experiences Modal */}
      {showSignatureModal && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-gradient-to-br from-red-950 to-stone-950 border-2 border-amber-300 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-gradient-to-r from-red-950 to-stone-950 p-4 border-b border-amber-300">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-2xl font-bold text-amber-300">Signature Experiences</h3>
                <button
                  onClick={() => setShowSignatureModal(false)}
                  className="p-2 hover:bg-white/10 rounded-lg"
                >
                  <X className="w-6 h-6 text-stone-50" />
                </button>
              </div>
              
              {/* Category Filter */}
              <div className="flex flex-wrap gap-2">
                {['all', 'Exclusive Package', 'Adventure Package', 'Wine Trail', 'Culinary Experience', 'Wellness Day', 'Day Trip'].map(type => (
                  <button
                    key={type}
                    onClick={() => setSignatureFilter(type)}
                    className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                      signatureFilter === type
                        ? 'bg-amber-400 text-black font-semibold'
                        : 'bg-black/50 text-stone-300 border border-stone-600 hover:border-amber-400'
                    }`}
                  >
                    {type === 'all' ? 'All Experiences' : type}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 md:p-6 grid gap-4">
              {signatureExperiences
                .filter(exp => signatureFilter === 'all' || exp.experienceType === signatureFilter)
                .map(exp => (
                <div
                  key={exp.id}
                  className="bg-black/40 border border-stone-700 rounded-xl p-4 hover:border-amber-400 transition-all"
                >
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 mb-3">
                    <h4 className="text-xl font-bold text-stone-50">{exp.name}</h4>
                    <div className="flex flex-wrap gap-2">
                      <span className="text-xs bg-amber-400/20 text-amber-300 px-2 py-1 rounded">
                        {exp.duration}
                      </span>
                      <span className="text-xs bg-red-900/50 text-red-300 px-2 py-1 rounded">
                        {exp.price}
                      </span>
                      <span className="text-xs bg-stone-700 text-stone-300 px-2 py-1 rounded">
                        {exp.experienceType}
                      </span>
                    </div>
                  </div>
                  <p className="text-stone-300 mb-3 text-sm md:text-base leading-relaxed">
                    {exp.whatToExpect || exp.insiderStory?.substring(0, 200) + '...'}
                  </p>
                  {exp.experienceHighlights && (
                    <div className="mb-4">
                      <div className="flex flex-wrap gap-2">
                        {exp.experienceHighlights.slice(0, 3).map((highlight, idx) => (
                          <span key={idx} className="text-xs bg-black/30 text-stone-400 px-2 py-1 rounded">
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  <button
                    onClick={() => planAroundExperience(exp)}
                    className="w-full bg-amber-400 text-black font-bold py-3 rounded-lg hover:bg-amber-300 transition-all active:scale-95"
                  >
                    Plan My Day Around This
                  </button>
                </div>
              ))}
              {signatureExperiences.filter(exp => signatureFilter === 'all' || exp.experienceType === signatureFilter).length === 0 && (
                <p className="text-stone-400 text-center py-8">No experiences found for this category.</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Email Itinerary Modal */}
      {showEmailModal && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-gradient-to-br from-red-950 to-stone-950 border-2 border-amber-300 rounded-2xl max-w-md w-full">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-amber-300">Email Your Itinerary</h3>
                <button
                  onClick={() => setShowEmailModal(false)}
                  className="p-2 hover:bg-white/10 rounded-lg"
                >
                  <X className="w-6 h-6 text-stone-50" />
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const email = e.target.email.value;
                  if (email) {
                    handleEmailItinerary(email);
                  }
                }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-stone-300 mb-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="your@email.com"
                    className="w-full bg-black/50 border border-red-800 rounded-lg p-3 text-stone-50 focus:border-amber-400 focus:outline-none"
                  />
                </div>

                <p className="text-stone-400 text-sm">
                  We'll send your complete itinerary including all local insider tips and directions.
                </p>

                <button
                  type="submit"
                  className="w-full bg-amber-400 text-black font-bold py-3 rounded-xl hover:bg-amber-300 transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  Send Itinerary
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-stone-950 border-t border-stone-800 p-6 mt-12">
        <div className="max-w-6xl mx-auto text-center text-stone-400">
          <p className="mb-2">© {new Date().getFullYear()} {APP_CONFIG.hotelName}</p>
          <p className="text-sm">Powered by TravelSpring • Supporting Local Businesses</p>
        </div>
      </footer>
    </div>
  );
};

export default RioNidoTravelPlanner;
