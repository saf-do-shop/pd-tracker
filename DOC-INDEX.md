# 📚 PD Tracker - Documentation Index

Welcome to PD Tracker! This file helps you navigate all the documentation.

---

## 🚀 Quick Start

**New to the app?** Start here:

1. **[SETUP.md](SETUP.md)** - How to run the app and get started (5 min read)
2. **[SCREEN-GUIDE.md](SCREEN-GUIDE.md)** - Visual walkthrough of every screen (10 min read)
3. **Open the app** - http://localhost:8080 (or double-click index.html)
4. **Load demo data** - Console: `loadSampleData()` then refresh

---

## 📖 Documentation Files

### For Users (Agents & Managers)

#### [SCREEN-GUIDE.md](SCREEN-GUIDE.md)
**What it covers:**
- Visual description of every section
- What you can do in each area
- Step-by-step guides for common tasks
- Pro tips and keyboard shortcuts

**Read this if you want to:** Learn how to use the app

---

#### [SETUP.md](SETUP.md)
**What it covers:**
- How to access the app
- Quick start instructions
- First steps for new users
- How to load demo data
- Tips for teams and managers

**Read this if you want to:** Get the app running

---

### For Developers & Admins

#### [README.md](README.md)
**What it covers:**
- Complete feature list
- Technical architecture
- Ashby API integration guide (3 approaches)
- Customization instructions
- Browser compatibility
- Future enhancement ideas

**Read this if you want to:** Customize, deploy, or integrate with other systems

---

#### [PROJECT-SUMMARY.md](PROJECT-SUMMARY.md)
**What it covers:**
- Comprehensive project overview
- Complete feature breakdown
- Technical specifications
- File sizes and architecture
- Design highlights and color palette
- Testing guide
- Customization examples
- Deliverables checklist

**Read this if you want to:** Understand what was built and how to extend it

---

## 💻 Code Files

### [index.html](index.html)
**~12KB** - Main application structure
- Semantic HTML5
- All sections and modals
- Sidebar navigation
- No external dependencies

### [styles.css](styles.css)
**~18KB** - Complete styling
- CSS Variables for theming
- Responsive design (mobile, tablet, desktop)
- Modern animations and transitions
- Card-based layout system

### [app.js](app.js)
**~35KB** - Full application logic
- Class-based architecture
- AI path generator
- Goal management system
- Data persistence (localStorage)
- Export functionality

### [demo-data.js](demo-data.js)
**~3KB** - Sample data loader
- Pre-configured profile
- 4 sample goals (3 active, 1 completed)
- 3 sample reflections
- Console functions for testing

---

## 🎯 Choose Your Path

### "I'm an agent and want to use the app"
1. Read: [SETUP.md](SETUP.md) → [SCREEN-GUIDE.md](SCREEN-GUIDE.md)
2. Open: http://localhost:8080
3. Complete your profile and start creating goals!

### "I'm a manager and want to understand the tool"
1. Read: [SETUP.md](SETUP.md) → [PROJECT-SUMMARY.md](PROJECT-SUMMARY.md)
2. Load demo data: Console → `loadSampleData()`
3. Browse all sections to see what agents will experience
4. Read "Tips for Your Team" in [SETUP.md](SETUP.md)

### "I'm a developer and need to customize it"
1. Read: [README.md](README.md) → [PROJECT-SUMMARY.md](PROJECT-SUMMARY.md)
2. Review code files: `app.js`, `styles.css`, `index.html`
3. Check "Customization Guide" in [PROJECT-SUMMARY.md](PROJECT-SUMMARY.md)
4. See "Ashby Integration" section in [README.md](README.md)

### "I want to deploy this for my team"
1. Read: [README.md](README.md) → "Future Enhancements" section
2. Consider: Host on internal server or shared drive
3. Optional: Set up backend for multi-user support
4. Optional: Integrate Ashby API for live jobs
5. Train team: Share [SCREEN-GUIDE.md](SCREEN-GUIDE.md) with everyone

---

## 🗂️ File Structure

```
dev-compass/
│
├── 📄 index.html              # Main application
├── 🎨 styles.css              # All styling
├── ⚙️ app.js                  # Application logic
├── 🧪 demo-data.js            # Sample data loader
│
├── 📚 Documentation:
│   ├── DOC-INDEX.md           # This file
│   ├── SETUP.md               # Quick start guide
│   ├── SCREEN-GUIDE.md        # Visual walkthrough
│   ├── README.md              # Technical documentation
│   └── PROJECT-SUMMARY.md     # Complete project overview
```

**Total size:** ~68KB (incredibly lightweight!)

---

## 🔍 Find What You Need

### Looking for...

**"How do I create a goal?"**
→ [SCREEN-GUIDE.md](SCREEN-GUIDE.md) - "My Goals" section

**"How do I integrate with Ashby?"**
→ [README.md](README.md) - "Shopify Internal Job Board Integration" section

**"What features are included?"**
→ [PROJECT-SUMMARY.md](PROJECT-SUMMARY.md) - "Key Features Delivered" section

**"How do I customize career paths?"**
→ [PROJECT-SUMMARY.md](PROJECT-SUMMARY.md) - "Customization Guide" section

**"Where is my data stored?"**
→ [README.md](README.md) - "Data Storage" section

**"How do I export my progress?"**
→ [SCREEN-GUIDE.md](SCREEN-GUIDE.md) - "Top Bar" section

**"What makes this different from Coachy?"**
→ [PROJECT-SUMMARY.md](PROJECT-SUMMARY.md) - "How It Differs from Coachy" section

**"Can agents use this on mobile?"**
→ [README.md](README.md) - "Browser Compatibility" section

**"How do I add more goal suggestions?"**
→ [PROJECT-SUMMARY.md](PROJECT-SUMMARY.md) - "Customization Guide" section

**"What's the color scheme?"**
→ [PROJECT-SUMMARY.md](PROJECT-SUMMARY.md) - "Design Highlights" section

---

## 🎓 Learning Path

### For First-Time Users (30 minutes)

1. **5 min** - Read [SETUP.md](SETUP.md)
2. **5 min** - Open app and load demo data
3. **10 min** - Read [SCREEN-GUIDE.md](SCREEN-GUIDE.md)
4. **10 min** - Explore each section of the app

### For Power Users (1 hour)

1. **10 min** - Complete your actual profile
2. **15 min** - Review generated paths and create 3 goals
3. **10 min** - Update goal progress and add a reflection
4. **15 min** - Browse opportunities and career paths
5. **10 min** - Export your data and review

### For Administrators (2 hours)

1. **20 min** - Read [README.md](README.md)
2. **30 min** - Read [PROJECT-SUMMARY.md](PROJECT-SUMMARY.md)
3. **30 min** - Review all code files
4. **20 min** - Test customization changes
5. **20 min** - Plan deployment strategy

---

## 💡 Pro Tips

### For Reading Documentation
- Start with [SETUP.md](SETUP.md) - shortest and most practical
- Use Ctrl+F (Cmd+F) to search within documents
- Check the "Find What You Need" section above for quick answers
- All docs use Markdown - readable in any text editor

### For Using the App
- Load demo data first to see examples
- Complete profile thoroughly for best path recommendations
- Start with 2-3 goals, not 10
- Export before important meetings

### For Customizing
- Use browser dev tools (F12) to experiment with styles
- Check console for helpful messages
- Test with demo data before rolling out
- Read inline code comments in `app.js`

---

## 🆘 Need Help?

### Common Issues

**"Page is blank when I open it"**
- Make sure you're opening index.html (not styles.css or app.js)
- Try the local server: http://localhost:8080
- Check browser console (F12) for errors

**"Demo data not loading"**
- Open console (F12)
- Type exactly: `loadSampleData()`
- Press Enter
- Refresh page (F5 or Cmd+R)

**"My data disappeared"**
- Did you clear browser data/cache?
- Data is stored in localStorage (browser-specific)
- Use Export button regularly to backup
- Check if you're in incognito/private mode

**"App looks broken on mobile"**
- Responsive design is built-in
- Try landscape orientation for better experience
- Some features optimized for desktop

---

## 🎉 Ready to Start!

You now have everything you need to use, customize, or deploy PD Tracker!

### Quickest Start (2 minutes):
1. Open http://localhost:8080
2. Open console (F12)
3. Type: `loadSampleData()`
4. Refresh page
5. Start exploring!

---

## 📞 Questions?

If you can't find what you need:
1. Use Ctrl+F to search within documentation files
2. Check the "Find What You Need" section above
3. Review inline code comments in JavaScript files
4. Consult with your tech team

---

**Happy exploring!** 🧭

*Last updated: January 2026*
*Version: 1.0.0*

