# PD Tracker 📈

A professional development tool for Shopify Support teams (T2, SSA, TMS, ExOD) to track goals, manage Coachy metrics, build personal playbooks, and discover internal opportunities.

## Features

### ✨ Core Functionality

1. **Personal Profile & AI-Powered Path Generation**
   - Agents complete a detailed profile about their skills, interests, and aspirations
   - The app generates personalized career path recommendations based on their inputs
   - Suggestions include specific action items, potential roles, and timelines

2. **Goal Management System**
   - Create and track development goals across 6 categories:
     - Technical Skills
     - Soft Skills
     - Product Knowledge
     - Performance Metrics
     - Leadership & Mentoring
     - Cross-Functional Experience
   - Progress tracking with visual progress bars
   - Filter goals by category

3. **Goal Suggestion Engine**
   - "Need Ideas?" button provides curated goal suggestions
   - 10+ pre-built goal templates to help agents get started
   - Context-aware suggestions based on current role and experience

4. **Career Path Explorer**
   - Browse 6+ potential career paths within Shopify
   - Each path includes:
     - Detailed description
     - Required skills
     - Career trajectory information
     - Relevant tags

5. **Internal Job Opportunities**
   - View current openings from Shopify's internal job board
   - Filter by department and location
   - Direct links to apply on Ashby
   - Save jobs for later review

6. **Progress Dashboard**
   - Visual analytics of goal completion
   - Milestone tracking for completed goals
   - Reflection journal for documenting growth
   - Export progress data as JSON

7. **Manager View**
   - Managers can access team member progress (coming soon)
   - Review goals and provide feedback
   - Track team development trends

## Getting Started

### Installation

1. Extract the files to your desired location
2. Open `index.html` in a modern web browser
3. No server or installation required - runs entirely in the browser!

### First Steps

1. **Complete Your Profile** (Profile tab)
   - Enter your basic information
   - Select your areas of expertise
   - Choose your top 3 interests
   - Share your career aspirations
   
2. **Review Generated Paths**
   - After saving your profile, personalized career paths will be generated
   - Review recommendations and action items
   - Create goals directly from suggested paths

3. **Create Your First Goal** (My Goals tab)
   - Click "Create New Goal"
   - Need help? Click "💡 Need Ideas?" for suggestions
   - Set a target date and add milestones

4. **Track Progress** (Progress tab)
   - Monitor your goal completion
   - Add reflections about your learning journey
   - Celebrate milestones!

## Data Storage

All data is stored locally in your browser using `localStorage`. This means:
- ✅ Your data is private and stays on your device
- ✅ No server or database required
- ✅ Works offline after first load
- ⚠️ Clearing browser data will erase your progress
- 💡 Use the Export button to backup your data regularly

## Shopify Internal Job Board Integration

### Current Implementation

The app displays sample job opportunities with the structure ready for live integration with [Shopify's internal Ashby job board](https://app.ashbyhq.com/internal/job-board).

### Future Integration Options

To integrate with live Ashby data, you have several options:

#### Option 1: Ashby API (Recommended)
```javascript
// Example API integration in loadJobOpportunities()
async loadJobOpportunities() {
    try {
        const response = await fetch('https://api.ashbyhq.com/internal/jobs', {
            headers: {
                'Authorization': 'Bearer YOUR_API_KEY',
                'Content-Type': 'application/json'
            }
        });
        const jobs = await response.json();
        this.displayJobOpportunities(jobs);
    } catch (error) {
        console.error('Failed to load jobs:', error);
        this.displayFallbackJobs();
    }
}
```

#### Option 2: Backend Proxy
Create a simple backend service that:
1. Authenticates with Ashby's API
2. Fetches internal job postings
3. Serves them to your frontend
4. Caches results for performance

#### Option 3: Manual Feed
- Export job data from Ashby periodically
- Convert to JSON format
- Host as a static file
- Fetch from your app

### API Requirements

To integrate with Ashby, you'll need:
- Internal API access credentials
- Permission to access internal job board data
- CORS configuration (if calling directly from browser)

### Job Data Structure Expected

```json
{
  "jobs": [
    {
      "id": "job_123",
      "title": "Senior Support Advisor",
      "department": "Support",
      "location": "Remote",
      "type": "Full-time",
      "description": "Job description...",
      "posted": "2024-01-15",
      "url": "https://app.ashbyhq.com/internal/job/123"
    }
  ]
}
```

## Customization

### Adding New Career Paths

Edit the `loadCareerPaths()` method in `app.js`:

```javascript
this.careerPaths.push({
    title: 'Your New Path',
    description: 'Description of the path',
    tags: ['Tag1', 'Tag2'],
    skills: ['Skill 1', 'Skill 2', 'Skill 3']
});
```

### Adding New Goal Suggestions

Edit the `getGoalSuggestions()` method in `app.js`:

```javascript
{
    title: 'Your Goal Title',
    description: 'Goal description',
    category: 'Display Category',
    categoryValue: 'technical' // or soft-skills, product, etc.
}
```

### Customizing the AI Path Generator

The `generatePersonalizedPaths()` method uses agent profile data to create customized recommendations. Modify the logic to match your team's specific roles and opportunities.

## Browser Compatibility

- Chrome/Edge: ✅ Fully supported
- Firefox: ✅ Fully supported
- Safari: ✅ Fully supported
- Internet Explorer: ❌ Not supported

## Tech Stack

- **Frontend**: Vanilla JavaScript (ES6+)
- **Styling**: Custom CSS with CSS Variables
- **Storage**: Browser localStorage
- **Dependencies**: None! Zero external libraries

## Future Enhancements

- [ ] Backend integration with real user database
- [ ] Live Ashby API integration
- [ ] Manager dashboard with team analytics
- [ ] Goal sharing and collaboration
- [ ] Integration with performance review systems
- [ ] Gamification (badges, achievements)
- [ ] Slack notifications for milestones
- [ ] Calendar integration for goal deadlines
- [ ] Peer feedback and recognition

## Support

For questions or issues with this tool, please contact your team lead or reach out in your team's Slack channel.

## License

Internal use only - Shopify Support Team

---

**Built with ❤️ for Support Team Professional Development**

