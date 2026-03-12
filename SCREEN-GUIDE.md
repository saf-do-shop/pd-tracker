# 🎨 PD Tracker - Screen Guide

This guide shows you what each section of the app looks like and what you can do there.

---

## 📊 Dashboard (Home Screen)

**What you see:**
- 4 stat cards at the top:
  - 🎯 Active Goals
  - ✅ Completed Goals
  - 🔥 Day Streak
  - 📊 Overall Progress %

- Current Focus section (your recent goals)
- Suggested for You (personalized recommendations)
- Quick Actions (4 buttons to jump to key features)

**What you can do:**
- Get an overview of your progress
- Quickly access any section
- See your active goals at a glance

---

## 👤 My Profile

**What you see:**
- Form with fields for:
  - Your name
  - Current role (dropdown)
  - Time at Shopify (dropdown)
  - Areas of expertise (checkboxes - 8 options)
  - What excites you (checkboxes - select top 3 from 9)
  - Career aspirations (text area)
  - Current challenges (text area)

- After saving:
  - **🎯 Your Personalized Career Paths** section appears
  - Shows 4-6 career paths tailored to your profile
  - Each path includes recommendations, potential roles, timeline

**What you can do:**
- Complete your profile (required for personalization)
- Click "Generate Personalized Paths"
- Review suggested career directions
- Click "Create Goal from This Path" on any path

**Pro tip:** The more thoughtful your answers, the better your path recommendations!

---

## 🎯 My Goals

**What you see:**
- "Create New Goal" button (top right)
- Category filters (7 buttons):
  - All Goals
  - Technical Skills
  - Soft Skills
  - Product Knowledge
  - Performance
  - Leadership
  - Cross-Functional

- Goal cards showing:
  - Title and description
  - Category badge
  - Target date
  - Progress bar (0-100%)
  - Update Progress and Delete buttons

**What you can do:**
- Create new goals (click "+ Create New Goal")
- Filter goals by category
- Update progress on any goal
- Delete goals you no longer need

**Creating a goal:**
1. Click "+ Create New Goal"
2. Modal opens with form:
   - Goal title (required)
   - Category (dropdown, required)
   - Description (optional)
   - Target date (optional)
3. Stuck? Click "💡 Need Ideas?" for 10 suggestions
4. Click any suggestion to auto-fill the form
5. Click "Save Goal"

---

## 💡 Explore Paths

**What you see:**
- Grid of career path cards (6 pre-loaded):
  - Technical Support Specialist
  - Support Team Lead
  - Plus Support Specialist
  - Support Operations Analyst
  - Product Support Partner
  - Merchant Success Partner

- Each card shows:
  - Title
  - Description
  - Key skills (bulleted list)
  - Tags
  - "Learn More" button

**What you can do:**
- Browse different career directions
- Understand skill requirements
- Get inspired for goal creation
- Click "Learn More" for additional details

---

## 🚀 Opportunities

**What you see:**
- Filter bar:
  - Department dropdown (All, Support, Engineering, Product, Operations)
  - Location dropdown (All, Remote, Toronto, Ottawa)
  - 🔄 Refresh Jobs button

- Job cards showing:
  - Job title
  - Department, location, posted date
  - Description
  - "View on Ashby" button (opens internal job board)
  - "Save for Later" button

- Note at bottom explaining sample data and Ashby integration

**What you can do:**
- Browse internal job openings
- Filter by department and location
- Click "View on Ashby" to see full job posting
- Save jobs you're interested in

**Note:** Currently shows sample jobs. See README.md for Ashby API integration instructions.

---

## 📈 Progress

**What you see:**

### Goal Progress Overview section:
- Overall progress bar
- Category breakdown (grid of cards):
  - Each category shows: name, completion ratio, progress bar

### Milestones & Achievements section:
- List of completed goals
- Shows: title, completion date, category
- Green checkmark and colored border for completed items

### Reflection Journal section:
- "+ Add Reflection" button
- List of reflection entries showing:
  - Title
  - Date
  - Content

**What you can do:**
- Review your overall progress
- See breakdown by category
- Celebrate completed goals
- Add new reflections about your learning
- Document achievements and insights

**Adding a reflection:**
1. Click "+ Add Reflection"
2. Modal opens with form:
   - Reflection title (required)
   - Content (required) - share learnings, accomplishments, insights
3. Click "Save Reflection"
4. Reflection appears in chronological order

---

## 🎛️ Sidebar Navigation

**Always visible on left side:**

- Logo and app name at top
- Menu items:
  - 📊 Dashboard
  - 👤 My Profile
  - 🎯 My Goals
  - 💡 Explore Paths
  - 🚀 Opportunities
  - 📈 Progress

- At bottom:
  - 👥 Manager View button
  - Version info (v1.0.0)

**What you can do:**
- Click any menu item to navigate
- Currently active section is highlighted in purple

---

## 🎨 Top Bar

**Always visible at top:**

- Left side:
  - Welcome message (personalized with your name)
  - Subtitle

- Right side:
  - 📥 Export button (download progress as JSON)
  - ❓ Help button (opens quick start guide)
  - Your avatar (first letter of name)

**What you can do:**
- Export your data anytime
- Access help guide
- See your personalized greeting

---

## 🎯 Modals (Pop-ups)

### Create/Edit Goal Modal
- Title: "Create New Goal"
- Fields: Goal title, category, description, target date
- Buttons: "💡 Need Ideas?", Cancel, Save Goal

### Need Ideas Modal
- Title: "💡 Need Goal Ideas?"
- Shows: 10 clickable suggestion cards
- Click any card to auto-fill goal form

### Add Reflection Modal
- Title: "Add Reflection"
- Fields: Reflection title, content (text area)
- Buttons: Cancel, Save Reflection

### Help Guide Modal
- Title: "📚 Quick Start Guide"
- Shows: 4-step getting started instructions
- Tip about data backup

---

## 🎨 Design Elements

### Color Coding
- **Purple gradient** - Primary buttons, stat icons, active navigation
- **Teal** - Secondary accents, borders on special cards
- **Green** - Success, completed items
- **Orange** - Warnings, attention items
- **Red** - Delete actions, errors

### Visual Indicators
- **Progress bars** - Show % completion with gradient fill
- **Badges** - Category tags with rounded corners
- **Stat cards** - Large icons with gradient backgrounds
- **Empty states** - Friendly messages when no data exists

### Animations
- Smooth hover effects on buttons and cards
- Fade-in for modals
- Slide-up for modal content
- Spinner for loading states

---

## 📱 Responsive Behavior

### Desktop (> 768px)
- Sidebar always visible
- Multi-column grids
- Full feature set

### Tablet (768px - 1200px)
- Sidebar always visible
- Single-column for some grids
- Touch-friendly buttons

### Mobile (< 768px)
- Sidebar hidden (can be toggled in future)
- Stacked single-column layout
- 2-column stat grid
- Full-width modals

---

## 🎮 Keyboard Navigation

- **Tab** - Move between interactive elements
- **Enter** - Activate buttons/links
- **Esc** - Close modals
- All forms accessible via keyboard

---

## 💾 Data Management

### Auto-Save
- Profile saved on form submit
- Goals saved on create/update/delete
- Reflections saved on create
- All changes instant to localStorage

### Export
1. Click 📥 Export button
2. JSON file downloads: `development-compass-YYYY-MM-DD.json`
3. Contains: profile, goals, reflections, export timestamp

### Demo Data
1. Open browser console (F12)
2. Type: `loadSampleData()`
3. Press Enter
4. Refresh page
5. See pre-filled data!

### Clear Data
1. Open browser console (F12)
2. Type: `clearAllData()`
3. Confirm the prompt
4. Page reloads with clean slate

---

## 🎉 Getting Started Flow

**Recommended first-time experience:**

1. **Dashboard** → Click "Complete Profile"
2. **Profile** → Fill out all fields → "Generate Personalized Paths"
3. Review your 4-6 personalized paths
4. **Goals** → Click "+ Create New Goal" (or use "Create Goal from This Path")
5. Create 2-3 goals to start
6. **Progress** → Click "+ Add Reflection" after your first win
7. **Opportunities** → Browse jobs for inspiration
8. **Dashboard** → See your stats populate!

---

## 🌟 Pro Tips

1. **Profile is key** - Better profile = better path recommendations
2. **Start small** - 2-3 goals is better than 10 incomplete ones
3. **Update regularly** - Weekly progress updates keep momentum
4. **Reflect often** - Monthly reflections build your portfolio
5. **Export before 1-on-1s** - Share progress with manager
6. **Use filters** - Category filters help focus on specific skill areas
7. **Celebrate wins** - Mark goals 100% complete to see them in milestones!

---

## 🎨 Visual Hierarchy Summary

```
┌─────────────────────────────────────────────────┐
│ SIDEBAR         │ TOP BAR                       │
│ (Navigation)    │ (Welcome + Actions)           │
├─────────────────┼───────────────────────────────┤
│ 📊 Dashboard    │                               │
│ 👤 My Profile   │   MAIN CONTENT AREA          │
│ 🎯 My Goals     │   (Active Section)           │
│ 💡 Explore      │                               │
│ 🚀 Opportunities│   - Stats                     │
│ 📈 Progress     │   - Cards                     │
│                 │   - Forms                     │
│ ───────────     │   - Lists                     │
│ 👥 Manager View │                               │
│ v1.0.0          │                               │
└─────────────────┴───────────────────────────────┘
```

---

**Now you're ready to explore every corner of PD Tracker!** 📈

Start at the Dashboard and work your way through each section. Happy growing! 🌱

