# 🎬 Seat Booking Application

A complete **frontend-only** seat booking application built with Next.js, React, and TailwindCSS. This application simulates a movie theater seat selection experience with real-time seat locking, countdown timers, and persistent state management.

## ✨ Features

### Core Functionality
- **Interactive Seat Selection**: Click to select/deselect available seats
- **Seat Locking System**: Selected seats are locked for 10 minutes with auto-expiry
- **Real-time Countdown**: Visual countdown timer for each selected seat
- **Persistent State**: Selected seats persist across page refreshes using LocalStorage
- **Responsive Design**: Dark theme UI optimized for desktop and mobile

### Seat Types
- **Regular Seats**: $12 per seat
- **Premium Seats**: $18 per seat (marked with purple border)
- **Occupied Seats**: Pre-booked seats that cannot be selected

### User Experience
- Visual feedback for seat status (available, selected, occupied)
- Booking summary panel with total price calculation
- Individual seat cancellation from summary panel
- Auto-unlock when timer expires
- Accessibility support with keyboard navigation

## 🏗️ Project Structure

```
seat-booking/
├── components/
│   ├── Seat.jsx              # Individual seat component
│   ├── SeatRow.jsx           # Row of seats with labels
│   ├── SeatGrid.jsx          # Complete seat grid with screen
│   ├── SummaryPanel.jsx      # Booking summary sidebar
│   └── Legend.jsx            # Seat type legend
│
├── hooks/
│   ├── useLocalStorage.js    # LocalStorage wrapper hook
│   ├── useSeatData.js        # Seat data management
│   └── useSeatLock.js        # Seat locking with timers
│
├── utils/
│   ├── constants.js          # App constants and config
│   ├── storageKeys.js        # LocalStorage key definitions
│   └── seatHelpers.js        # Helper functions
│
├── data/
│   └── seats.json            # Mock seat data (96 seats)
│
├── pages/
│   ├── _app.js               # Next.js app wrapper
│   ├── index.jsx             # Homepage (redirects)
│   └── select-seats/
│       └── index.jsx         # Main seat selection page
│
└── styles/
    └── globals.css           # Global styles with Tailwind
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd seat-booking
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## 🎯 How It Works

### Seat Selection Flow

1. **User clicks a seat**
   - If available → locks seat, starts 10-minute timer
   - If selected → unlocks seat, cancels timer
   - If occupied → no action

2. **Seat Locking**
   - Lock expiry time stored: `Date.now() + (10 * 60 * 1000)`
   - Timer ID saved in ref for cleanup
   - Lock data persisted to LocalStorage

3. **Auto-Expiry**
   - Background interval checks every second
   - Compares `Date.now()` vs `expiresAt`
   - Auto-unlocks expired seats

4. **State Persistence**
   - Selected seats saved to LocalStorage
   - Lock expiry times saved to LocalStorage
   - On page reload, timers restored with remaining time

### Key Technical Details

#### Custom Hooks

**useLocalStorage**
- Syncs React state with LocalStorage
- Handles SSR safely (checks for `window`)
- Provides get/set/remove methods

**useSeatData**
- Loads mock data from JSON
- Merges with saved selections from LocalStorage
- Provides CRUD operations for seats
- Manages selected seats array

**useSeatLock**
- Manages lock timers using `setTimeout`
- Restores timers on page load
- Background interval for expired lock cleanup
- Provides lock/unlock/getTimeRemaining methods

## 🎨 Styling

Built with **TailwindCSS** featuring:
- Dark theme (#000000 background)
- Primary color: Orange (#d97706)
- Premium seats: Purple border (#8b5cf6)
- Smooth transitions and hover effects
- Responsive grid layout

## 📊 Data Model

### Seat Object
```javascript
{
  id: "A-1",           // Unique identifier (Row-Number)
  row: "A",            // Row letter (A-H)
  number: 1,           // Seat number (1-12)
  type: "regular",     // "regular" or "premium"
  status: "available"  // "available", "occupied", or "selected"
}
```

### Lock Object
```javascript
{
  "A-1": 1732038123413,  // seatId: expiresAt timestamp
  "B-5": 1732038156789
}
```

## 🔧 Configuration

Edit [utils/constants.js](utils/constants.js) to customize:

```javascript
// Seat prices
SEAT_PRICES = {
  regular: 12,
  premium: 18
}

// Lock duration (default: 10 minutes)
SEAT_LOCK_DURATION = 10 * 60 * 1000

// Movie details
MOVIE_DETAILS = {
  title: 'The Midnight Chronicles',
  screen: 'Screen 3',
  time: '7:30 PM',
  date: 'Friday, Nov 1'
}
```

## 🧪 Testing

To test the functionality:

1. Select multiple seats and observe the countdown timers
2. Refresh the page - selected seats should persist
3. Wait for a timer to expire - seat should auto-unlock
4. Click "Continue to Payment" to see the summary
5. Cancel individual seats from the summary panel

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🚫 Limitations

As a **frontend-only** application:
- No real backend or database
- Seat locks are per-device (LocalStorage)
- No user authentication
- No actual payment processing
- Conflicts between multiple users not handled

## 🎓 Learning Objectives

This project demonstrates:
- React Hooks (useState, useEffect, useCallback, useRef)
- LocalStorage integration
- Timer management and cleanup
- Component composition
- State management patterns
- Responsive design with Tailwind
- Next.js Pages Router

## 📝 License

This is a demo project for educational purposes.

## 🙏 Acknowledgments

Built following modern React and Next.js best practices.
