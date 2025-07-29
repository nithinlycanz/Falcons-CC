<<<<<<< HEAD
# 🏏 Falcons Cricket Club Website

A comprehensive cricket club management website built with React, TypeScript, and Tailwind CSS featuring IPL-style design and complete club management functionality.

## ✨ Features

### 🏠 **Home Page**
- Hero section with cricket field background
- Real-time countdown to next match
- Club mission statement and achievements
- Interactive team image gallery

### 🏏 **Matches & Events**
- Comprehensive match listing with filtering (All/Upcoming/Completed)
- Detailed match cards with scores and results
- Tournament categorization
- Match venue and date information

### 👨‍💼 **Player Rankings & Stats**
- **Orange Cap** (Top Batsmen) leaderboard
- **Purple Cap** (Top Bowlers) leaderboard
- **All-Rounder** rankings
- Interactive player stat modals with detailed performance metrics
- Player photos and role classifications

### 🏆 **Tournament Table**
- IPL-style points table with sorting functionality
- Team positions with color-coded rankings
- Net Run Rate (NRR) calculations
- Win/Loss statistics
- Tournament rules and format details

### 🤝 **Sponsors**
- Interactive sponsor carousel with auto-play
- Clickable sponsor links
- Partnership information
- Sponsor logo showcase

### 🔐 **Admin Dashboard**
- Secure login system (Demo: admin/falcons123)
- Player management (Add/Edit/Delete)
- Match result updates
- Sponsor management
- Statistics overview
- File upload functionality for player images

## 🎨 Design Features

- **Color Scheme**: Dark Blue (#0d1b2a), Gold (#f4a261), White (#ffffff)
- **Typography**: Inter font family with proper hierarchy
- **Responsive Design**: Mobile-first approach with breakpoints
- **Animations**: Smooth transitions and hover effects
- **Modern UI**: IPL-inspired cricket aesthetics

## 🛠️ Technology Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Build Tool**: Vite
- **State Management**: React Hooks
- **Data Storage**: Mock data with local storage simulation

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd falcons-cricket-club
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/           # React components
│   ├── Admin.tsx        # Admin dashboard
│   ├── Footer.tsx       # Footer component
│   ├── Home.tsx         # Home page
│   ├── Matches.tsx      # Matches page
│   ├── Navbar.tsx       # Navigation
│   ├── Players.tsx      # Player rankings
│   ├── Sponsors.tsx     # Sponsors page
│   └── Tournament.tsx   # Tournament table
├── data/
│   └── mockData.ts      # Sample data
├── types/
│   └── index.ts         # TypeScript interfaces
├── App.tsx              # Main app component
├── index.css            # Global styles
└── main.tsx             # App entry point
```

## 🔧 Configuration

### Admin Access
- **Username**: `admin`
- **Password**: `falcons123`

### Customization

1. **Update Team Data**: Modify `src/data/mockData.ts`
2. **Change Colors**: Update Tailwind config or CSS variables
3. **Add New Features**: Create components in `src/components/`

## 🌐 Full-Stack Implementation Guide

To convert this to a complete MERN stack application:

### Backend Setup (Node.js + Express)

1. **Create API endpoints**:
   ```javascript
   // Example routes
   app.get('/api/players', getAllPlayers)
   app.post('/api/players', createPlayer)
   app.put('/api/players/:id', updatePlayer)
   app.delete('/api/players/:id', deletePlayer)
   ```

2. **Database Schema (MongoDB)**:
   ```javascript
   // Player Schema
   {
     name: String,
     role: String,
     runs: Number,
     wickets: Number,
     strikeRate: Number,
     economy: Number,
     matches: Number,
     image: String
   }
   ```

### Database Integration

1. **Install MongoDB dependencies**:
   ```bash
   npm install mongodb mongoose
   ```

2. **Connect to database**:
   ```javascript
   mongoose.connect('mongodb://localhost:27017/falcons-cc')
   ```

3. **Update frontend to use API calls**:
   ```javascript
   // Replace mock data with API calls
   const fetchPlayers = async () => {
     const response = await fetch('/api/players')
     return response.json()
   }
   ```

### Authentication (JWT)

1. **Install JWT dependencies**:
   ```bash
   npm install jsonwebtoken bcryptjs
   ```

2. **Implement secure login**:
   ```javascript
   const token = jwt.sign({ adminId }, process.env.JWT_SECRET)
   ```

### File Upload (Multer)

1. **Setup file upload**:
   ```javascript
   const multer = require('multer')
   const upload = multer({ dest: 'uploads/' })
   ```

## 📊 Features Breakdown

### Implemented ✅
- [x] Responsive design with cricket theme
- [x] Player statistics and rankings
- [x] Tournament points table
- [x] Match management system
- [x] Sponsor showcase
- [x] Admin dashboard with authentication
- [x] Real-time countdown timer
- [x] Interactive data tables with sorting
- [x] Modal dialogs for detailed views
- [x] Professional animations and transitions

### Future Enhancements 🚀
- [ ] Real-time database integration
- [ ] Live match scoring
- [ ] Push notifications
- [ ] Payment integration for memberships
- [ ] Social media integration
- [ ] Advanced analytics dashboard
- [ ] Mobile app companion
- [ ] Email newsletters

## 🎯 Key Features Highlight

1. **IPL-Style Design**: Professional cricket aesthetic with modern UI
2. **Complete Admin Panel**: Full CRUD operations for all data
3. **Real-time Updates**: Dynamic stat calculations and leaderboards
4. **Mobile Responsive**: Optimized for all device sizes
5. **Professional Animations**: Smooth transitions and interactions
6. **Comprehensive Data**: Players, matches, tournaments, sponsors

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Support

For support and questions:
- Email: info@falconscc.com
- Phone: +1 (555) 123-4567

---

**Built with ❤️ for Falcons Cricket Club**
=======
# Falcons-CC
>>>>>>> 39a74751a9b53a2ab53995a4274f367e0859e7b4
