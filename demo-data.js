// Sample data for demo/testing purposes
// To load this data, open browser console and run: loadSampleData()

function loadSampleData() {
    // Sample Profile
    const sampleProfile = {
        name: "Jordan Smith",
        role: "ssa",
        timeAtShopify: "1-2",
        expertise: ["payments", "plus", "billing", "technical"],
        interests: ["problem-solving", "technical-learning", "mentoring"],
        aspirations: "I'd love to move into a more technical role, potentially as a TMS Analyst or Technical Support Specialist. I really enjoy diving deep into complex payment issues and helping other agents learn.",
        challenges: "Sometimes I struggle with time management when handling multiple complex tickets. I'd also like to improve my API troubleshooting skills.",
        createdAt: new Date().toISOString()
    };

    // Sample Goals with Milestones
    const sampleGoals = [
        {
            id: "1",
            title: "Master Shopify Payments Escalations",
            category: "technical",
            description: "Become proficient in handling complex Shopify Payments issues including payout holds, verification, and disputes without escalation.",
            targetDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
            status: "active",
            progress: 60,
            milestones: [
                { id: "m1", title: "Complete Payments troubleshooting training", completed: true, completedAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString() },
                { id: "m2", title: "Shadow TMS on 5 payment escalations", completed: true, completedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString() },
                { id: "m3", title: "Handle 10 payment issues independently", completed: true, completedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString() },
                { id: "m4", title: "Create troubleshooting guide for payout holds", completed: false },
                { id: "m5", title: "Achieve 95% resolution rate on payment tickets", completed: false }
            ]
        },
        {
            id: "2",
            title: "Achieve 95% CSAT for 30 Days",
            category: "performance",
            description: "Consistently deliver exceptional customer experiences measured by CSAT scores.",
            targetDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
            status: "active",
            progress: 50,
            milestones: [
                { id: "m1", title: "Review CSAT feedback from last month", completed: true },
                { id: "m2", title: "Identify top 3 improvement areas", completed: true },
                { id: "m3", title: "Implement empathy phrases checklist", completed: false },
                { id: "m4", title: "Maintain 95%+ for week 1", completed: false }
            ]
        },
        {
            id: "3",
            title: "Mentor 2 New Team Members",
            category: "leadership",
            description: "Guide new hires through onboarding and be their go-to resource for questions.",
            targetDate: new Date(Date.now() + 120 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
            status: "active",
            progress: 33,
            milestones: [
                { id: "m1", title: "Complete buddy training certification", completed: true },
                { id: "m2", title: "Onboard first mentee", completed: false },
                { id: "m3", title: "Onboard second mentee", completed: false }
            ]
        },
        {
            id: "4",
            title: "Complete Plus Support Certification",
            category: "product",
            description: "Finish all Plus training modules and demonstrate expertise in Plus-specific features.",
            targetDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            createdAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(),
            completedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
            status: "completed",
            progress: 100,
            milestones: [
                { id: "m1", title: "Complete Plus foundations module", completed: true },
                { id: "m2", title: "Complete B2B & Wholesale module", completed: true },
                { id: "m3", title: "Complete Scripts & Checkout module", completed: true },
                { id: "m4", title: "Pass certification exam", completed: true }
            ]
        }
    ];

    // Sample Reflections
    const sampleReflections = [
        {
            id: "1",
            title: "First Week Mentoring Experience",
            content: "Started mentoring Alex this week. It's been really rewarding to see them progress! I learned that I need to be more patient and break down complex concepts into simpler terms. Also realized how much I've actually learned since I was in their shoes.",
            date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
            id: "2",
            title: "Handled Complex Payout Hold Case",
            content: "Successfully resolved a multi-processor payout hold issue today without escalation! The key was methodically checking Abacus for each processor and identifying that only the Stripe processor had a verification hold. Merchant was incredibly grateful. This is exactly the kind of work I want to do more of.",
            date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
            id: "3",
            title: "Completed Plus Certification",
            content: "Finally finished my Plus certification! The modules on B2B features and wholesale channels were particularly interesting. I feel much more confident handling Plus merchant inquiries now. Next step: applying this knowledge in real tickets.",
            date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
        }
    ];

    // Sample Skills (pre-assessed)
    const sampleSkills = [
        { id: 'payments', name: 'Shopify Payments', category: 'technical', description: 'Payout issues, verification, disputes, processor knowledge', level: 4, lastAssessed: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), history: [
            { date: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(), level: 2, previousLevel: 1, notes: 'Just starting to learn payments' },
            { date: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(), level: 3, previousLevel: 2, notes: 'Completed training, handling basic cases' },
            { date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), level: 4, previousLevel: 3, notes: 'Handling complex cases independently now' }
        ]},
        { id: 'plus', name: 'Plus Support', category: 'product', description: 'Plus-specific features, B2B, wholesale, scripts', level: 4, lastAssessed: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), history: [
            { date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), level: 4, previousLevel: 3, notes: 'Completed certification!' }
        ]},
        { id: 'api', name: 'API & Webhooks', category: 'technical', description: 'API troubleshooting, webhook configuration, app integrations', level: 2, lastAssessed: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(), history: [] },
        { id: 'pos', name: 'POS Systems', category: 'product', description: 'Retail POS, hardware troubleshooting, inventory sync', level: 2, lastAssessed: null, history: [] },
        { id: 'billing', name: 'Billing & Subscriptions', category: 'technical', description: 'Subscription issues, billing cycles, charge disputes', level: 3, lastAssessed: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(), history: [] },
        { id: 'markets', name: 'Markets & International', category: 'product', description: 'Multi-currency, duties, international selling', level: 2, lastAssessed: null, history: [] },
        { id: 'shipping', name: 'Shipping & Fulfillment', category: 'product', description: 'Carrier integrations, fulfillment workflows, label issues', level: 3, lastAssessed: null, history: [] },
        { id: 'apps', name: 'Apps & Integrations', category: 'technical', description: 'Third-party apps, embedded apps, OAuth flows', level: 2, lastAssessed: null, history: [] },
        { id: 'themes', name: 'Theme Development', category: 'technical', description: 'Liquid, theme architecture, customization', level: 1, lastAssessed: null, history: [] },
        { id: 'escalation', name: 'Escalation Handling', category: 'soft-skills', description: 'Complex case management, internal routing, urgency assessment', level: 4, lastAssessed: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), history: [] },
        { id: 'deescalation', name: 'De-escalation', category: 'soft-skills', description: 'Managing difficult conversations, empathy, resolution', level: 3, lastAssessed: null, history: [] },
        { id: 'coaching', name: 'Coaching & Mentoring', category: 'leadership', description: 'Training peers, knowledge sharing, buddy support', level: 3, lastAssessed: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(), history: [] },
        { id: 'documentation', name: 'Documentation', category: 'cross-functional', description: 'KB articles, process docs, SOPs', level: 3, lastAssessed: null, history: [] },
        { id: 'data-analysis', name: 'Data Analysis', category: 'cross-functional', description: 'Looker, metrics interpretation, trend identification', level: 2, lastAssessed: null, history: [] },
        { id: 'live-assist', name: 'Live Assist', category: 'technical', description: 'Real-time support for frontline, quick decision making', level: 4, lastAssessed: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), history: [] }
    ];

    // Sample Learning Log
    const sampleLearningLog = [
        {
            id: "l1",
            title: "Plus Support Certification",
            type: "certification",
            source: "Shopify Learn",
            notes: "Comprehensive training on Plus features including B2B, wholesale, scripts, and checkout customization. Really valuable for handling enterprise merchant issues.",
            relatedSkills: ["plus"],
            completedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
            duration: "multi-day"
        },
        {
            id: "l2",
            title: "Payments Troubleshooting Deep Dive",
            type: "course",
            source: "Internal Training",
            notes: "Learned about Abacus tools, payout hold reasons, verification processes, and processor-specific issues.",
            relatedSkills: ["payments"],
            completedAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
            duration: "4hr"
        },
        {
            id: "l3",
            title: "Shadowing TMS - Payment Escalations",
            type: "shadowing",
            source: "TMS Team",
            notes: "Observed how TMS handles complex payment escalations. Key insight: always check all processors in Abacus before concluding.",
            relatedSkills: ["payments", "escalation"],
            completedAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
            duration: "2hr"
        },
        {
            id: "l4",
            title: "De-escalation Techniques Workshop",
            type: "workshop",
            source: "Support Training Team",
            notes: "Practiced HEARD technique and empathy statements. Role-played difficult scenarios.",
            relatedSkills: ["deescalation"],
            completedAt: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString(),
            duration: "2hr"
        },
        {
            id: "l5",
            title: "API Fundamentals for Support",
            type: "article",
            source: "Guru",
            notes: "Basic overview of REST APIs, webhooks, and common integration issues. Need to practice more with real cases.",
            relatedSkills: ["api"],
            completedAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
            duration: "30min"
        }
    ];

    // Sample Progress History (last 14 days)
    const sampleProgressHistory = [];
    for (let i = 13; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        sampleProgressHistory.push({
            date: date.toISOString().split('T')[0],
            goalsActive: 3,
            goalsCompleted: 1,
            avgProgress: Math.min(100, 45 + (13 - i) * 3 + Math.floor(Math.random() * 5)),
            avgSkillLevel: "2.8",
            learningEntries: 5,
            reflections: 3
        });
    }

    // Sample Coachy Goals (manager-set goals)
    const sampleCoachyGoals = [
        {
            id: "coachy1",
            type: "csat",
            customTitle: "",
            title: "CSAT Score",
            currentValue: "92%",
            targetValue: "95%",
            targetDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            managerNotes: "Focus on empathy statements and setting clear expectations. Review CSAT feedback weekly.",
            priority: "high",
            status: "active",
            createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
            progressUpdates: [
                { date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), previousValue: "90%", newValue: "92%" }
            ]
        },
        {
            id: "coachy2",
            type: "aht",
            customTitle: "",
            title: "Average Handle Time (AHT)",
            currentValue: "14:30",
            targetValue: "12:00",
            targetDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            managerNotes: "Work on using templates more effectively and identifying core issues faster.",
            priority: "medium",
            status: "active",
            createdAt: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000).toISOString(),
            progressUpdates: [
                { date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(), previousValue: "16:00", newValue: "15:00" },
                { date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), previousValue: "15:00", newValue: "14:30" }
            ]
        },
        {
            id: "coachy3",
            type: "quality",
            customTitle: "",
            title: "Quality Score",
            currentValue: "88%",
            targetValue: "90%",
            targetDate: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            managerNotes: "Remember to document all steps taken and include relevant order/shop IDs.",
            priority: "high",
            status: "active",
            createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
            progressUpdates: []
        },
        {
            id: "coachy4",
            type: "fcr",
            customTitle: "",
            title: "First Contact Resolution (FCR)",
            currentValue: "85%",
            targetValue: "85%",
            targetDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            managerNotes: "Great job maintaining FCR! Keep anticipating follow-up questions.",
            priority: "medium",
            status: "achieved",
            createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
            achievedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
            progressUpdates: [
                { date: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(), previousValue: "78%", newValue: "82%" },
                { date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(), previousValue: "82%", newValue: "85%" }
            ]
        }
    ];

    // Sample Playbook Entries (Quick References + Escalation Logs)
    const samplePlaybook = [
        {
            id: "pb1",
            type: "quick-ref",
            title: "Stripe Payout Hold - Multi-Processor Check",
            topic: "payments",
            tags: ["stripe", "payout-hold", "verification", "abacus"],
            content: `When merchant reports payout hold, ALWAYS check ALL processors in Abacus:\n\n1. Go to Abacus > Payments > Processor Status\n2. Check each processor individually (Stripe, Shopify Payments, PayPal, etc.)\n3. Payout holds can be processor-specific, not account-wide\n4. Common hold reasons:\n   - Verification pending (ID, bank statement)\n   - Risk review\n   - Chargeback threshold exceeded\n   - First payout delay (new accounts)\n\n⚠️ Key insight: Merchants often have multiple processors and only ONE might be on hold. Don't assume it's account-wide!`,
            createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
            views: 12,
            lastViewed: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
            id: "pb2",
            type: "quick-ref",
            title: "Plus Script Debugging Checklist",
            topic: "plus",
            tags: ["plus", "scripts", "checkout", "debugging"],
            content: `When Plus merchant's script isn't working:\n\n✅ Pre-checks:\n- Is the script published (not just saved)?\n- Is it applied to the correct checkout?\n- Check for syntax errors in Shopify admin\n\n✅ Common issues:\n- Script conflicts with other scripts\n- API version mismatch\n- Conditional logic not matching test cases\n- Product/variant IDs changed\n\n✅ Testing:\n- Use test mode in Script Editor\n- Check browser console for JS errors\n- Verify with actual checkout (not preview)\n\n📞 If still stuck: Escalate to Plus Team with:\n- Script code\n- Expected vs actual behavior\n- Test case details`,
            createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
            views: 8,
            lastViewed: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
            id: "pb3",
            type: "escalation",
            title: "Webhook Delivery Failures - App Integration",
            topic: "api",
            tags: ["webhooks", "api", "integration", "debugging"],
            issue: "Merchant's third-party inventory app wasn't receiving order webhooks. Orders were being placed but inventory wasn't updating in the external system.",
            reason: "After basic troubleshooting (webhook status, endpoint verification), the issue appeared to be intermittent and related to specific order types. Needed Engineering investigation.",
            escalatedTo: "engineering",
            resolution: "Engineering found that webhooks were being sent but the merchant's server was rate-limiting requests. The app's webhook endpoint couldn't handle the volume during flash sales. Solution: Merchant worked with app developer to increase server capacity.",
            learning: "Always check webhook delivery logs in detail - look for HTTP response codes. 429 (Too Many Requests) indicates rate limiting on the RECEIVING end, not Shopify's. This isn't a Shopify issue but a merchant's infrastructure issue.",
            couldHandleNext: true,
            createdAt: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000).toISOString(),
            views: 5
        },
        {
            id: "pb4",
            type: "quick-ref",
            title: "Markets - Duty & Tax Calculation Gotchas",
            topic: "markets",
            tags: ["markets", "duties", "taxes", "international"],
            content: `Common Markets duty/tax issues:\n\n1️⃣ "Duties showing $0"\n- Check if HS codes are assigned to products\n- Verify country is enabled for duty collection\n- Product might be duty-exempt category\n\n2️⃣ "Tax not calculating correctly"\n- Check tax registration for that country\n- Verify tax-inclusive vs tax-exclusive pricing\n- Check if product has tax override\n\n3️⃣ "Customer charged twice for duties"\n- Check if merchant is using DDP vs DAP\n- Might be carrier also collecting at delivery\n- Review shipping profile settings\n\n📍 Key settings location: Settings > Markets > [Country] > Duties and taxes`,
            createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
            views: 15,
            lastViewed: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString()
        },
        {
            id: "pb5",
            type: "escalation",
            title: "POS Hardware - Card Reader Connectivity Loop",
            topic: "pos",
            tags: ["pos", "hardware", "card-reader", "bluetooth"],
            issue: "Merchant's Tap & Chip reader kept disconnecting and reconnecting every 30 seconds. Tried all standard troubleshooting: forget device, re-pair, restart iPad, update POS app.",
            reason: "Standard troubleshooting exhausted. Suspected hardware defect but wanted to confirm before arranging replacement.",
            escalatedTo: "tms",
            resolution: "TMS identified that the merchant had two Shopify POS apps installed (regular and beta). Both were trying to maintain connection to the reader, causing the loop. Uninstalling the beta app resolved the issue.",
            learning: "Always check if merchant has multiple versions of POS app installed. Ask: 'Do you have any beta or test apps installed?' Also check iPad storage for duplicate Shopify apps.",
            couldHandleNext: true,
            createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
            views: 3
        },
        {
            id: "pb6",
            type: "quick-ref",
            title: "De-escalation Phrases That Work",
            topic: "other",
            tags: ["soft-skills", "de-escalation", "empathy", "csat"],
            content: `Phrases I've found effective for upset merchants:\n\n🎯 Opening:\n- "I can hear how frustrating this is, and I'm here to help."\n- "Let me make sure I fully understand what's happening."\n\n🎯 During investigation:\n- "I'm looking into this right now - give me just a moment."\n- "I want to make sure I get this right for you."\n\n🎯 When delivering bad news:\n- "Here's what I CAN do for you..."\n- "While I can't [X], I can offer [Y] as an alternative."\n\n🎯 Closing:\n- "Is there anything else I can clarify?"\n- "I want to make sure you feel confident about next steps."\n\n❌ Avoid:\n- "Unfortunately..." (sounds negative)\n- "As I said before..." (sounds dismissive)\n- "That's our policy" (sounds inflexible)`,
            createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
            views: 22,
            lastViewed: new Date().toISOString()
        }
    ];

    // Save to localStorage
    localStorage.setItem('devCompass_profile', JSON.stringify(sampleProfile));
    localStorage.setItem('devCompass_goals', JSON.stringify(sampleGoals));
    localStorage.setItem('devCompass_coachyGoals', JSON.stringify(sampleCoachyGoals));
    localStorage.setItem('devCompass_playbook', JSON.stringify(samplePlaybook));
    localStorage.setItem('devCompass_reflections', JSON.stringify(sampleReflections));
    localStorage.setItem('devCompass_skills', JSON.stringify(sampleSkills));
    localStorage.setItem('devCompass_learningLog', JSON.stringify(sampleLearningLog));
    localStorage.setItem('devCompass_progressHistory', JSON.stringify(sampleProgressHistory));

    console.log('✅ Sample data loaded successfully!');
    console.log('Please refresh the page to see the demo data.');
    
    alert('✅ Sample data loaded! Please refresh the page to see the demo data.\n\nThis includes:\n- A completed T2 SSA profile\n- 4 goals with milestones (3 active, 1 completed)\n- 4 Coachy goals (3 active, 1 achieved)\n- 6 Playbook entries (4 quick refs, 2 escalations)\n- 15 skill assessments with history\n- 5 learning log entries\n- 3 reflection journal entries\n- 14 days of progress history');
}

function clearAllData() {
    if (confirm('Are you sure you want to clear ALL data? This cannot be undone.')) {
        localStorage.removeItem('devCompass_profile');
        localStorage.removeItem('devCompass_goals');
        localStorage.removeItem('devCompass_coachyGoals');
        localStorage.removeItem('devCompass_playbook');
        localStorage.removeItem('devCompass_reflections');
        localStorage.removeItem('devCompass_skills');
        localStorage.removeItem('devCompass_learningLog');
        localStorage.removeItem('devCompass_progressHistory');
        console.log('🗑️ All data cleared!');
        alert('All data has been cleared. Refresh the page to start fresh.');
        location.reload();
    }
}

// Make functions available globally
window.loadSampleData = loadSampleData;
window.clearAllData = clearAllData;

// Log instructions on page load
console.log('%c📚 PD Tracker - Professional Development for Support Teams', 'font-size: 16px; font-weight: bold; color: #8B5CF6;');
console.log('To load sample data for testing: loadSampleData()');
console.log('To clear all data: clearAllData()');
console.log('Your progress is automatically saved to localStorage.');
console.log('Use Export/Import buttons to backup or transfer your data.');
