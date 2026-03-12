# PD Tracker - Setup Instructions

## Quick Start

Your PD Tracker app is ready to use! Here's how to access it:

### Option 1: Direct File Access (Simplest)
1. Navigate to `/Users/saffrondoporto/Downloads/dev-compass/`
2. Double-click `index.html`
3. The app will open in your default browser

### Option 2: Local Server (Recommended for Testing)
A local web server is currently running at:

**http://localhost:8080**

Simply open this URL in your browser!

To start the server manually in the future:
```bash
cd /Users/saffrondoporto/Downloads/dev-compass
python3 -m http.server 8080
```

To stop the server: Press `Ctrl+C` in the terminal

---

## 🎯 What You Built

### Features Implemented

✅ **Personal Profile with AI Path Generation**
- Agents input their skills, interests, and career goals
- App intelligently generates 4-6 personalized career paths
- Each path includes specific recommendations, roles, and timelines

✅ **Comprehensive Goal Management**
- 6 goal categories (Technical, Soft Skills, Product, Performance, Leadership, Cross-Functional)
- Progress tracking with visual indicators
- Filter and organize goals by category

✅ **Goal Suggestion Engine**
- "Need Ideas?" feature with 10+ curated suggestions
- Click any suggestion to auto-fill goal creation form
- Context-aware based on current role

✅ **Career Path Explorer**
- 6 pre-loaded career paths to explore
- Detailed skill requirements for each path
- Tags and categorization

✅ **Internal Job Board Integration**
- Sample job listings styled like real opportunities
- Filter by department and location
- Direct links to Ashby internal job board
- Ready for API integration (see README)

✅ **Progress Dashboard**
- Real-time stats (Active Goals, Completed, Streak, Overall Progress)
- Visual progress bars and charts
- Category-wise breakdown

✅ **Reflection Journal**
- Document learnings and achievements
- Track milestones and completed goals
- Build a portfolio of growth

✅ **Data Persistence**
- All data stored in browser localStorage
- Auto-save on every action
- Export functionality to JSON

✅ **Manager View Framework**
- Button in sidebar (functionality can be expanded)

---

## 🎨 Design Highlights

- **Modern UI**: Clean, professional interface inspired by contemporary dashboards
- **Distinct from Coachy**: Original design with unique color scheme and layout
- **Responsive**: Works on desktop, tablet, and mobile
- **Accessible**: Semantic HTML, proper contrast ratios, keyboard navigation
- **No Dependencies**: Pure vanilla JavaScript - fast and reliable

---

## 🔗 Ashby Integration

The app currently displays sample job opportunities. To integrate with Shopify's internal Ashby job board:

### Integration Options:

1. **Ashby API** (requires credentials)
2. **Backend proxy** (recommended for security)
3. **Periodic JSON export** (simplest for internal use)

Full documentation in `README.md`

---

## 📊 How It Works

### Data Flow:
```
Agent Profile → AI Path Generator → Personalized Recommendations
     ↓
Create Goals → Track Progress → Milestones & Reflections
     ↓
Export Data (for reviews/1-on-1s)
```

### Manager Access:
- Managers can use the "Manager View" button
- Can access agent data if needed for 1-on-1s
- Agents control their own data and privacy

---

## 🚀 Next Steps

### For Immediate Use:
1. Open the app and complete your profile
2. Review the generated career paths
3. Create your first 2-3 goals
4. Share with your team!

### For Customization:
- **Add more career paths**: Edit `loadCareerPaths()` in `app.js`
- **Customize goal suggestions**: Edit `getGoalSuggestions()` in `app.js`
- **Modify AI path logic**: Edit `generatePersonalizedPaths()` in `app.js`
- **Integrate Ashby API**: See integration section in `README.md`

### For Deployment:
- Host on internal server or GitHub Pages
- Add authentication if needed
- Connect to central database for manager access
- Set up regular backups

---

## 📁 File Structure

```
dev-compass/
├── index.html          # Main HTML structure
├── styles.css          # All styling (modern, responsive)
├── app.js             # Full application logic
├── README.md          # Comprehensive documentation
└── SETUP.md           # This file
```

---

## 💡 Tips for Your Team

1. **Encourage Regular Updates**: Agents should update goal progress weekly
2. **Use Reflections**: Add reflections after completing goals or learning something new
3. **Export Regularly**: Use export button before 1-on-1s or reviews
4. **Manager 1-on-1s**: Agents can share their dashboard during check-ins
5. **Celebrate Milestones**: Acknowledge when agents complete goals!

---

## 🎓 Key Differentiators from Coachy

1. **Interactive Goal Creation**: Click-through wizards and suggestion engine
2. **AI-Powered Path Generation**: Personalized based on profile inputs
3. **Internal Job Board**: Direct integration with career opportunities
4. **Reflection Journal**: Document the "why" behind the progress
5. **Export Functionality**: Share progress in meetings
6. **Modern UI**: Contemporary design language

---

## ❓ FAQ

**Q: Where is my data stored?**
A: In your browser's localStorage. It's private to your device.

**Q: Can my manager see my goals?**
A: Not automatically. You control when to share. The "Manager View" can be enhanced later.

**Q: What if I clear my browser data?**
A: Your progress will be lost. Use the Export button regularly to backup.

**Q: Can I use this on my phone?**
A: Yes! The app is fully responsive and works on mobile browsers.

**Q: How do I integrate with real Ashby jobs?**
A: See the "Shopify Internal Job Board Integration" section in README.md

---

## 🎉 You're All Set!

Your professional development tool is ready to help your team grow. Open http://localhost:8080 to start using it!

For questions or enhancements, refer to the full README.md or reach out to your tech team.

**Happy Growing! 🌱**

