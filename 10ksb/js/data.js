/* ------------------------------------------------------------------
   10KSB Field Guide — module content
   Written from one scholar's class notes (Cohort 28, Spring 2024),
   rewritten as general study material. Not official program material.
------------------------------------------------------------------- */

window.GUIDE = {
  modules: [
    {
      id: "orientation",
      num: "00",
      kind: "Kickoff",
      title: "Orientation",
      subtitle: "The growth plan is the whole game",
      color: "#1f4d3a",
      bigIdea: "Your growth plan is the number one deliverable. Every week, apply what you learned to your own business and add it to the plan.",
      summary: "The program uses a Babson-built curriculum. Each module adds a chapter to your growth plan. Treat the plan as a roadmap, a guide and a source of accountability, and keep it a repeatable routine you return to after graduation.",
      sections: [
        { h: "How the program works", points: [
          "The curriculum comes from Babson College and runs module by module.",
          "Each module ends with work you apply to your own business.",
          "Those pieces add up to one written growth plan plus a short pitch of it."
        ]},
        { h: "How to win the program", points: [
          "Make small progress every week instead of cramming the plan at the end.",
          "Use the plan as a roadmap (where you are going), a guide (how) and accountability (did you do it).",
          "Make planning a repeatable routine. The habit is worth more than any single document."
        ]}
      ],
      apply: [
        { id: "orient-why", q: "Why are you doing this program? What would make it a success for you?" },
        { id: "orient-routine", q: "When each week will you sit down to work on your growth plan?" }
      ],
      terms: [
        ["Growth plan", "The program's main deliverable: a written plan for the next stage of your business, built one module at a time."],
        ["Roadmap, guide, accountability", "The three jobs a growth plan does: says where you're going, how you'll get there, and whether you did it."]
      ],
      quiz: [
        { q: "What is the number one deliverable of the program?", a: ["A pitch deck", "The growth plan", "A loan application", "A marketing campaign"], c: 1 },
        { q: "What's the best way to build the growth plan?", a: ["Write it all the final week", "Hire a consultant", "Add to it a little every week", "Copy a template"], c: 2 }
      ],
      tools: ["growth"]
    },

    {
      id: "m1",
      num: "01",
      kind: "Module 1",
      title: "You and Your Business",
      subtitle: "Opportunity, social value and where you're headed",
      color: "#2e5e8c",
      bigIdea: "Sometimes the best way to serve your community is to build a business that makes money, then give back to the causes you care about.",
      summary: "Module 1 asks why your business exists, what social value it creates, and where you want it to end up. It introduces the opportunity for growth and exit thinking, and it goes into government and public-sector contracting as a growth channel.",
      sections: [
        { h: "Social and economic value", points: [
          "List what you already do for your community and why you do it.",
          "Social and economic value can grow together. One example from class: a company that first focused on making a great product, then used that success to fund giving.",
          "Values you state in public attract customers and employees who share them. That makes them a filter for culture.",
          "Practical ideas: buy from diverse-owned vendors, hold regular service days, give your expertise to another small business."
        ]},
        { h: "Exit strategy: start with the end", points: [
          "Where do you want to go?",
          "How will you get there?",
          "What will it look like when you arrive?"
        ]},
        { h: "The opportunity for growth", points: [
          "Finish this sentence: 'The opportunity to build my future growth is…'",
          "Know exactly what you want to sell, and focus the business on it.",
          "Check the basics: is your website current, and what certifications can you add?"
        ]},
        { h: "Public-sector contracting playbook", points: [
          "Write a one-page capability statement that shows past performance.",
          "Get certified where you qualify (for example MBE, SBE, HUBZone) and register your commodity codes.",
          "Find opportunities on SAM.gov and research past federal awards in FPDS. Check local agencies' procurement pages too.",
          "Look at past bids to see budgets. It's a good way to judge pricing.",
          "Know your own costs before you bid.",
          "Go to pre-proposal meetings. Buyers know each other, so meet the buyers.",
          "After a loss, ask for a debrief."
        ]}
      ],
      apply: [
        { id: "m1-social", q: "What do you do now for social good, and why? What could you add?" },
        { id: "m1-exit", q: "Exit: where do you want to go, how will you get there, and what does arriving look like?" },
        { id: "m1-opp", q: "Finish the sentence: 'The opportunity to build my future growth is…'" }
      ],
      terms: [
        ["Capability statement", "A one-page summary of what you do, your certifications, codes and past performance, written for buyers."],
        ["SAM.gov", "The U.S. government's system for registering as a vendor and finding contract opportunities."],
        ["FPDS", "The Federal Procurement Data System, a searchable database of past federal contract awards."],
        ["Exit strategy", "Your plan for how you'll eventually leave the business (sell, pass it on, wind it down) and what that looks like."]
      ],
      quiz: [
        { q: "Which is a good way to judge pricing on a public bid?", a: ["Guess high", "Look at past bids and their budgets", "Match the lowest competitor", "Ask the buyer to name a price"], c: 1 },
        { q: "Which three questions frame an exit strategy?", a: ["Who, what, when", "Where to go, how to get there, what arrival looks like", "Price, product, place", "Revenue, cost, profit"], c: 1 },
        { q: "What should a capability statement include?", a: ["Your full financials", "Past performance, on one page", "Your personal résumé", "Five years of tax returns"], c: 1 }
      ],
      tools: []
    },

    {
      id: "m2",
      num: "02",
      kind: "Module 2",
      title: "Growth & Opportunities",
      subtitle: "Management, Market, Money",
      color: "#b0592a",
      bigIdea: "Creating value is solving problems.",
      summary: "Module 2 introduces the pathways to growth and the three growth factors: Management, Market and Money. You draft an opportunity statement, test it against trends and your customer, and are honest about what you want to build.",
      sections: [
        { h: "The three growth factors", points: [
          "Management: do you have the people, leadership and systems to grow?",
          "Market: is there real, reachable demand for what you sell?",
          "Money: can you fund the growth, and will it pay off?"
        ]},
        { h: "Writing the opportunity statement", points: [
          "Name 2–3 trends that affect your business (technology, globalization, how each generation uses media, and so on).",
          "Know your customer. What problem do you solve for them, and how does your solution change things for them?",
          "Size the market with free sources such as SBA data and market-sizing tools.",
          "Be honest about what you really want to build."
        ]},
        { h: "Pressure-test it with AI", points: [
          "Prompt: 'You are a business growth strategist. My opportunity statement is: [statement]. Identify 3 problems with it.'",
          "Then: 'You are an expert copywriter. Rewrite this statement in 10 words or less.'",
          "Take the results to office hours."
        ]},
        { h: "Find your blind spots", points: [
          "Ask yourself: what are my blind spots?",
          "Keep a 'made my day difficult' log: a shared sheet where the team records friction as it happens.",
          "Let your team challenge assumptions and ask questions.",
          "Cleaner internal processes make the product and the customer experience better."
        ]}
      ],
      apply: [
        { id: "m2-trends", q: "Which 2–3 trends affect your business most?" },
        { id: "m2-problem", q: "What problem do you solve for your customer, and how does your solution change things for them?" },
        { id: "m2-opp", q: "Draft your opportunity statement (then cut it to 10 words)." }
      ],
      terms: [
        ["Three growth factors", "Management, Market, Money: the three things that make growth possible or block it."],
        ["Opportunity statement", "A short statement of the growth opportunity you will pursue and why it's real."],
        ["Blind spot", "Something hurting your business that you can't see from where you sit. Find them by asking your team and logging friction."]
      ],
      quiz: [
        { q: "What are the three growth factors?", a: ["People, Product, Price", "Management, Market, Money", "Sales, Service, Systems", "Vision, Mission, Values"], c: 1 },
        { q: "According to Module 2, creating value means…", a: ["Raising prices", "Solving problems", "Hiring more people", "Going viral"], c: 1 }
      ],
      tools: ["growth"]
    },

    {
      id: "fsw",
      num: "02½",
      kind: "Workshop",
      title: "Financial Statements Workshop",
      subtitle: "Financials are the scoreboard. You are the coach.",
      color: "#1f4d3a",
      bigIdea: "If cash is king, cash flow is queen, and you protect the queen at all times.",
      summary: "A full day on reading and managing by the numbers: lagging vs. leading metrics, the P&L in plain English, the balance sheet, cash flow health, budgeting, pricing for overhead, break-even and seasonality.",
      sections: [
        { h: "Lagging vs. leading metrics", points: [
          "Lagging metrics measure what already happened: the P&L, balance sheet and cash flow.",
          "Leading metrics look ahead: forecasts and predictions.",
          "One lagging number on its own tells you almost nothing. Combine several and you can see patterns and trends, which you then turn into leading metrics.",
          "% change = (new − old) ÷ old"
        ]},
        { h: "The P&L in plain English", points: [
          "Revenue: not your money yet. It's a promise.",
          "COGS / cost of sales: what it costs to deliver that promise. In a services business, this is the labor that delivers the work.",
          "Gross profit: this is your money.",
          "Operating expenses (overhead): the bills you pay no matter what you sell.",
          "Operating income / EBITDA: what you made before interest, taxes and accounting adjustments.",
          "Net profit: whatever is left over."
        ]},
        { h: "Managing by the numbers", points: [
          "You need four numbers: a baseline, a goal, the actual, and the variance.",
          "Every unusual variance, good or bad, needs an explanation and an action item.",
          "Compare costs as a % of sales, not in dollars. Common-size statements divide every line by revenue.",
          "Watch for scope creep and expense creep: insurance, rent, utilities and cleaning costs that keep rising quietly."
        ]},
        { h: "Cash flow: alive, healthy or dying", points: [
          "Alive: $1 in for every $1 out (1:1).",
          "Healthy: more than 1:1, ideally $2 in for every $1 out.",
          "Dying: less than $1 in for every $1 out.",
          "Get healthier by collecting faster and paying slower. Call people who owe you, and check in with clients who are current: 'Did we do a good job? You can pay online by card.'",
          "Zero point: the balance you treat as $0. For example, cash on hand minus three payrolls."
        ]},
        { h: "Budgeting and forecasting", points: [
          "Base next year's budget on last year's actuals.",
          "Estimate expenses high and income low.",
          "Historicals are notes (an explanation and an action). Forecasts are assumptions: show how you calculated them and why.",
          "Use a line of credit in cycles: draw it down, pay it back. Don't spend it and hope.",
          "Honor the budget you set for yourself, even when the item goes on sale. Positive pressure brings out good work."
        ]},
        { h: "Pricing, overhead and break-even", points: [
          "Overhead absorption: price every job so it covers its share of overhead. Don't pay for overhead out of profit.",
          "Example: $500 labor + $500 materials = $1,000 cost; × 1.33 markup = $1,330 price.",
          "In a services business your people's hours are the inventory. Wrap rates help price them.",
          "When a client says the price is too high, the problem is value, not price. Reinforce the value.",
          "Bidding a job holds your margin. Buying a job gives up margin to win it.",
          "Know your break-even monthly, quarterly and annually."
        ]},
        { h: "Seasonality", points: [
          "Put January–December side by side for the last 3–5 years.",
          "Mark each year's lowest month red and highest month green.",
          "Use % change to find the patterns, then plan cash around them."
        ]}
      ],
      apply: [
        { id: "fsw-pulse", q: "Is your business alive, healthy or dying right now? What's your ratio of cash in to cash out?" },
        { id: "fsw-zero", q: "What is your zero point, and what will you do when you reach it?" },
        { id: "fsw-creep", q: "Where is scope creep or expense creep hiding in your business?" }
      ],
      terms: [
        ["Lagging metric", "A measure of what already happened, such as the income statement, balance sheet or cash flow statement."],
        ["Leading metric", "A forward-looking measure or forecast built from patterns in lagging data."],
        ["Gross profit", "Revenue minus cost of goods or cost of sales. The money that's actually yours."],
        ["EBITDA", "Earnings before interest, taxes, depreciation and amortization. Shows what the operating business earns."],
        ["Common-size statement", "A financial statement with every line shown as a % of revenue."],
        ["Variance", "The difference between the goal and the actual. Every unusual one needs an explanation and an action."],
        ["Zero point", "The cash balance you treat as zero, e.g. cash minus three payrolls."],
        ["Cash vs. accrual", "Cash basis records income when the money arrives. Accrual records it when it's earned (invoiced)."],
        ["Overhead absorption", "Building overhead into each job's price so profit never pays for overhead."],
        ["Break-even", "The point where revenue exactly covers all costs, where you move from red to black."]
      ],
      quiz: [
        { q: "% change is calculated as…", a: ["(old − new) ÷ new", "(new − old) ÷ old", "new ÷ old", "new − old"], c: 1 },
        { q: "A business bringing in $2 for every $1 going out is…", a: ["Alive", "Healthy", "Dying", "Bankable"], c: 1 },
        { q: "The four numbers for managing by the numbers are baseline, goal, actual and…", a: ["Forecast", "Variance", "Margin", "Budget"], c: 1 },
        { q: "A client says your price is too high. The workshop says this is really a…", a: ["Price issue", "Value issue", "Cash issue", "Timing issue"], c: 1 },
        { q: "When forecasting, you should…", a: ["Estimate income high, expenses low", "Estimate income low, expenses high", "Use industry averages only", "Skip it in year one"], c: 1 }
      ],
      tools: ["pl", "variance", "cash", "zero", "markup", "breakeven", "season"]
    },

    {
      id: "m3",
      num: "03",
      kind: "Module 3",
      title: "Money & Metrics",
      subtitle: "Accounting is the foundation; finance is the analysis",
      color: "#6b4c9a",
      bigIdea: "Get your accounting right first. Then you can do finance, which is working out what the numbers are telling you.",
      summary: "Module 3 goes deeper on the three financial statements and the ratios lenders and owners watch. It covers what growth does to cash, scenario planning, and comparing yourself to industry benchmarks.",
      sections: [
        { h: "The three statements", points: [
          "Income statement (P&L): revenue, costs and profit over a period.",
          "Balance sheet: what you own (assets), what you owe (liabilities) and what's left (equity) at a point in time.",
          "Statement of cash flows: where cash actually came from and went."
        ]},
        { h: "What growth does to your numbers", points: [
          "When you grow, expenses can rise faster than revenue. Keep variable expenses in line.",
          "New companies are expected to run at a loss for a while, which shows up as negative retained earnings.",
          "In a services business, the employees and contractors who deliver the work belong in COGS / cost of sales."
        ]},
        { h: "Ratios to know", points: [
          "Leverage = total liabilities ÷ total equity. Aim for under 3.0×.",
          "Current ratio = current assets ÷ current liabilities.",
          "Quick ratio = (current assets − inventory) ÷ current liabilities.",
          "Compare your ratios with industry benchmarks. The gaps show where to improve."
        ]},
        { h: "Projections and scenarios", points: [
          "Build projections in Excel (the preferred method) or a planning tool like LivePlan.",
          "In scenario planning, change one factor at a time. Otherwise you can't tell what caused the result.",
          "Hire a bookkeeper who knows your industry to clean up your books, then do the analysis on top of clean numbers."
        ]}
      ],
      apply: [
        { id: "m3-books", q: "How clean and current are your books? Who will keep them that way?" },
        { id: "m3-bench", q: "Pick 2–3 ratios. How do you compare to your industry's benchmarks?" }
      ],
      terms: [
        ["Balance sheet", "A snapshot of assets, liabilities and equity at one point in time. Assets = Liabilities + Equity."],
        ["Leverage ratio", "Total liabilities ÷ total equity. Under 3.0× is the target discussed."],
        ["Current ratio", "Current assets ÷ current liabilities. Can you cover the next 12 months?"],
        ["Quick ratio", "(Current assets − inventory) ÷ current liabilities. A stricter version of the current ratio."],
        ["Retained earnings", "Cumulative profits kept in the business. Negative is normal for young companies."]
      ],
      quiz: [
        { q: "Leverage (liabilities ÷ equity) should generally be under…", a: ["1.0×", "3.0×", "5.0×", "10×"], c: 1 },
        { q: "In scenario planning you should change…", a: ["Everything at once", "One factor at a time", "Only revenue", "Nothing"], c: 1 },
        { q: "The quick ratio leaves out which current asset?", a: ["Cash", "Accounts receivable", "Inventory", "Prepaid expenses"], c: 2 }
      ],
      tools: ["ratios", "pl"]
    },

    {
      id: "lender",
      num: "03½",
      kind: "Clinic",
      title: "You Are the Lender",
      subtitle: "See your business the way a bank does",
      color: "#8c2e3f",
      bigIdea: "In a service business, your best collateral is your accounts receivable.",
      summary: "A short clinic where you play the lender. Banks judge a loan with the 5 C's of Credit, and seeing your business through that lens shows you what to fix before you ask for money.",
      sections: [
        { h: "The 5 C's of Credit", points: [
          "Character: your track record and credit score. Do you pay what you owe?",
          "Capital: how much of your own money is in the business.",
          "Capacity: can the business's cash flow repay the loan?",
          "Collateral: what secures the loan if things go wrong.",
          "Conditions: the purpose of the loan, the economy and your industry."
        ]},
        { h: "For service businesses", points: [
          "Without much inventory or equipment, your AR (unpaid invoices) is your strongest collateral.",
          "Clean, current receivables and steady collections make you more bankable."
        ]}
      ],
      apply: [
        { id: "lender-5c", q: "Score yourself on each of the 5 C's. Which one is weakest, and how will you strengthen it?" }
      ],
      terms: [
        ["5 C's of Credit", "Character, Capital, Capacity, Collateral, Conditions: how lenders evaluate a borrower."],
        ["Capacity", "Whether the business's cash flow can cover the loan payments."],
        ["Accounts receivable (AR)", "Money customers owe you for work you've already invoiced."]
      ],
      quiz: [
        { q: "Which C is most tied to your credit score?", a: ["Capital", "Character", "Conditions", "Collateral"], c: 1 },
        { q: "For a service business, the best collateral is usually…", a: ["Office furniture", "Accounts receivable", "Inventory", "Your car"], c: 1 }
      ],
      tools: ["credit"]
    },

    {
      id: "m4",
      num: "04",
      kind: "Module 4",
      title: "You Are the Leader",
      subtitle: "Who you are, where you're going, and who's coming with you",
      color: "#2e5e8c",
      bigIdea: "There is real power in re-recruiting your own team.",
      summary: "Module 4 turns to you as the leader: your identity, a five-year picture of the company, and a vision statement your team can rally around. Classmates give each other feedback that tests whether the vision is specific and believable.",
      sections: [
        { h: "Pre-work: five questions", points: [
          "What does your company do now, and for whom?",
          "How do you stand out from competitors?",
          "What do you want the company to become in five years? Be specific: size, locations, markets, people, culture.",
          "How will you stand out to talented employees?",
          "How will you get from here to there?"
        ]},
        { h: "Vision vs. mission", points: [
          "A vision statement is mostly for you and your team. It describes the future as if it has already happened, with specific numbers, places, reputation and people.",
          "A mission statement faces outward. It's what the world needs to know about why you exist.",
          "Cut your list of core values down to the few that really drive behavior."
        ]},
        { h: "Common feedback on vision statements", points: [
          "Is your geography holding you back, or is it a deliberate advantage?",
          "Should you specialize in an industry, a niche, or a signature service?",
          "Words like 'most innovative' are subjective. Back them up with proof such as awards, certifications or metrics, and a PR plan.",
          "Name the specific wins (awards, clients, milestones) that would prove the vision came true."
        ]},
        { h: "Lead yourself", points: [
          "Who am I? Write down your roles and strengths.",
          "What have you learned about yourself as a leader?",
          "What metrics would show you're growing as a leader?",
          "Re-recruit your key people: take them to lunch and remind them why they chose you."
        ]}
      ],
      apply: [
        { id: "m4-five", q: "Five years out: what is your company's size, locations, markets, people and culture?" },
        { id: "m4-vision", q: "Draft your vision statement, written as if it's already true." },
        { id: "m4-rerecruit", q: "Who on your team will you re-recruit this month?" }
      ],
      terms: [
        ["Vision statement", "An internal, specific, future-tense picture of where the company will be."],
        ["Mission statement", "An external statement of why the company exists and who it serves."],
        ["Re-recruiting", "Deliberately re-winning your current team members' commitment, as if hiring them again."]
      ],
      quiz: [
        { q: "A vision statement is mainly for…", a: ["Customers", "You and your team", "Investors only", "Regulators"], c: 1 },
        { q: "Feedback on 'most innovative' in a vision usually asks you to…", a: ["Remove it", "Back it with proof like awards or metrics", "Say it louder", "Add more adjectives"], c: 1 }
      ],
      tools: []
    },

    {
      id: "m5",
      num: "05",
      kind: "Module 5",
      title: "It's the People",
      subtitle: "Culture, hiring, managing and delegating",
      color: "#b0592a",
      bigIdea: "Culture is defined by the worst behavior the leader is willing to tolerate.",
      summary: "Module 5 is about people: how leaders shape culture, how to attract talent in a tight market, what research says great managers do, and how to delegate and give feedback well.",
      sections: [
        { h: "Culture comes from the top", points: [
          "The organization takes on the personality and behavior of its leader.",
          "People do what you do, not what you say.",
          "Culture is shared beliefs, values and practices, like a family culture.",
          "Pre-work: bring an object that symbolizes your company's culture."
        ]},
        { h: "Hiring in a tight market", points: [
          "People want careers with purpose. How do you communicate your goals, culture and purpose?",
          "Ask interview questions that bring out a candidate's values, and connect them to yours.",
          "Which roles really need experience, and which could you train for?",
          "Are there new platforms or untapped pools of talent you could recruit from?",
          "Check your biases.",
          "What do you offer that offsets salary? Benefits, flexibility, culture, perks."
        ]},
        { h: "What great managers do (Google's Project Oxygen)", points: [
          "Coach well.",
          "Empower the team instead of micromanaging.",
          "Build an inclusive team environment.",
          "Focus on productivity and results.",
          "Communicate well, and listen.",
          "Support career development and discuss performance.",
          "Have a clear vision and strategy.",
          "Have key technical skills.",
          "Collaborate across the organization.",
          "Make decisions well."
        ]},
        { h: "Delegation in five parts", points: [
          "Specific responsibilities",
          "Expected results",
          "Level of authority",
          "Observation",
          "Feedback as needed",
          "Recommended reading: Turn the Ship Around by L. David Marquet."
        ]},
        { h: "Feedback for a good employee who could do more", points: [
          "Ask how they like to receive feedback.",
          "Talk about errors of omission (not acting) vs. errors of commission (acting and missing). Encourage them to lean toward being proactive.",
          "Tell them you're confident in them and that you need them."
        ]},
        { h: "Four HR principles from the session", points: [
          "An organization takes on the personality of whoever is in charge.",
          "Employees are an investment, not an expense.",
          "Hire for fit more than for skill.",
          "About 90% of workplace confusion, conflict, drama and poor performance comes from unclear roles, responsibilities and expected results."
        ]}
      ],
      apply: [
        { id: "m5-tolerate", q: "What behavior are you tolerating that's defining your culture?" },
        { id: "m5-offset", q: "What do you offer that offsets salary? How do you communicate it?" },
        { id: "m5-delegate", q: "Pick one thing to delegate. Write out the responsibilities, expected results, level of authority, and how you'll observe and give feedback." }
      ],
      terms: [
        ["Project Oxygen", "Google's research into what makes managers effective. It produced ten behaviors, starting with being a good coach."],
        ["Errors of omission vs. commission", "Omission is failing to act. Commission is acting and getting it wrong. Growth means accepting more of the second."],
        ["Hire for fit", "Weighing values and culture fit above skills that can be taught."]
      ],
      quiz: [
        { q: "Culture is defined by…", a: ["The mission statement", "The worst behavior the leader tolerates", "The office layout", "The benefits package"], c: 1 },
        { q: "Which is NOT one of the five parts of delegation?", a: ["Expected results", "Level of authority", "Doing it yourself to be safe", "Feedback as needed"], c: 2 },
        { q: "Most workplace confusion and drama comes from…", a: ["Low pay", "Unclear roles, responsibilities and expected results", "Remote work", "Personality clashes"], c: 1 }
      ],
      tools: ["delegate"]
    },

    {
      id: "m6",
      num: "06",
      kind: "Module 6",
      title: "Marketing & Selling",
      subtitle: "Map the buyer's journey and own your advantage",
      color: "#6b4c9a",
      bigIdea: "The Rule of 250: everyone knows about 250 people. How do you show up for yours?",
      summary: "Module 6 maps how customers find you, evaluate you and buy from you. It covers building a customer persona and being honest about your competitive advantage and where you're weak.",
      sections: [
        { h: "How do customers find you?", points: [
          "The Rule of 250: every person you meet knows roughly 250 others.",
          "Do customers first think of the business, or of a founder? If momentum depends on the founders' personalities, you need more touchpoints.",
          "Every interaction is a chance for a referral."
        ]},
        { h: "The buyer's journey", points: [
          "Need recognition / trigger: what event makes them start looking?",
          "Information search: where do they look, and who do they ask?",
          "Evaluation: how do they compare options (RFPs, proposals, estimates)?",
          "Purchase: contract, procurement, first payment. How long does it take?",
          "Post-purchase: onboarding and satisfaction check-ins (for example at 90 days).",
          "For each stage, write what the customer does and what you do. The gaps show you where to improve."
        ]},
        { h: "The customer persona", points: [
          "Identity (demographics): age, role, title.",
          "Motivations (psychographics): who they report to, what they're measured on, what recognition they want.",
          "Biggest pains: what keeps them stuck or unsure.",
          "A day in their life: work patterns, family, habits."
        ]},
        { h: "Competitive advantage", points: [
          "Common ways to differentiate: customer service, faster turnaround, higher quality.",
          "List the key variables you compete on, and honestly rate yourself on each.",
          "If you don't know how competitors price, deliver and serve clients, that gap is your first homework."
        ]}
      ],
      apply: [
        { id: "m6-journey", q: "Map the buyer's journey: what the customer does and what you do at each stage. Where's the gap?" },
        { id: "m6-persona", q: "Describe your customer persona: identity, motivations, biggest pains, a day in their life." },
        { id: "m6-adv", q: "What is your real competitive advantage, and how would a customer know it?" }
      ],
      terms: [
        ["Rule of 250", "The idea that everyone knows about 250 people, so each relationship can reach many more."],
        ["Buyer's journey", "Need recognition → information search → evaluation → purchase → post-purchase."],
        ["Customer persona", "A profile of your ideal buyer: identity, motivations, pains and a day in their life."],
        ["Psychographics", "A customer's motivations, values and attitudes, as opposed to demographics."]
      ],
      quiz: [
        { q: "What's the first stage of the buyer's journey?", a: ["Purchase", "Evaluation", "Need recognition / trigger", "Post-purchase"], c: 2 },
        { q: "Motivations in a persona are…", a: ["Demographics", "Psychographics", "Firmographics", "Geographics"], c: 1 }
      ],
      tools: ["journey"]
    },

    {
      id: "legal",
      num: "06½",
      kind: "Clinic",
      title: "Legal Clinic",
      subtitle: "Ask better legal questions, sooner",
      color: "#8c2e3f",
      bigIdea: "There's no such thing as a '1099 employee.' People are either employees or independent contractors.",
      summary: "The clinic aims to help you understand the common legal issues small businesses face, frame specific questions, and use lawyers and other professionals efficiently. The session covered Texas, so check your own state's rules. This is study material, not legal advice.",
      sections: [
        { h: "Clinic goals", points: [
          "Understand the legal issues US small businesses commonly face.",
          "Learn to frame specific legal questions.",
          "Practice using professional service providers efficiently."
        ]},
        { h: "Employees vs. independent contractors", points: [
          "There are employees and there are independent contractors. Nothing in between.",
          "Classification depends on the actual working relationship (control, independence, tools, exclusivity), not on what the paperwork calls it.",
          "Texas defaults to at-will employment: either side can end it with or without notice. Other states differ."
        ]},
        { h: "Federal laws by size", points: [
          "FMLA generally applies at 50+ employees and requires leave for certain medical and family situations.",
          "FLSA sets minimum wage and overtime and covers most businesses (for example, $500k+ in annual sales or engagement in interstate commerce). Violations can bring personal liability.",
          "A salaried employee isn't automatically exempt from overtime. Check the duties and pay tests.",
          "If you hire in other states, you must follow the laws where each employee works."
        ]},
        { h: "Practical protections", points: [
          "Anti-discrimination laws cover applicants as well as employees.",
          "Hiring paperwork should authorize lawful payroll deductions, including after termination.",
          "Write an employee handbook with a clear reporting structure: who to report problems to.",
          "Use a structured interview guide and stick to it. Unscripted 'good questions' can create risk.",
          "Consider employment practices liability insurance (EPLI)."
        ]}
      ],
      apply: [
        { id: "legal-class", q: "Review everyone who works with you. Is each person correctly classified as an employee or a contractor?" },
        { id: "legal-handbook", q: "What policies does your handbook need (or do you need one at all)? Who handles reports?" }
      ],
      terms: [
        ["At-will employment", "Either party can end employment at any time, with or without notice or cause, subject to the law."],
        ["FMLA", "Family and Medical Leave Act: job-protected leave. Generally applies to employers with 50+ employees."],
        ["FLSA", "Fair Labor Standards Act: federal minimum wage and overtime rules."],
        ["Exempt vs. non-exempt", "Whether an employee is exempt from overtime. Being salaried alone doesn't make someone exempt."],
        ["EPLI", "Employment practices liability insurance. Covers claims such as discrimination or wrongful termination."]
      ],
      quiz: [
        { q: "A '1099 employee' is…", a: ["A part-time employee", "Not a real category: people are employees or contractors", "An exempt employee", "A seasonal worker"], c: 1 },
        { q: "Is a salaried employee automatically exempt from overtime?", a: ["Yes", "No, duties and pay tests apply", "Only in Texas", "Only after a year"], c: 1 },
        { q: "Anti-discrimination laws protect…", a: ["Only current employees", "Employees and applicants", "Only contractors", "Only managers"], c: 1 }
      ],
      tools: ["classify"]
    },

    {
      id: "m7",
      num: "07",
      kind: "Module 7",
      title: "Operations & Processes",
      subtitle: "If you have to be there, your company has no value",
      color: "#1f4d3a",
      bigIdea: "Failing on paper is far cheaper than failing in real life. Map the process first.",
      summary: "Module 7 shows how operations create value: map your processes, document them, measure them, and assign owners, so the business runs (and can be sold) without you in every decision.",
      sections: [
        { h: "Why processes create value", points: [
          "They let you duplicate yourself. Content scales; your time doesn't.",
          "They create consistency and a culture of alignment.",
          "The business no longer needs the founder or CEO to succeed.",
          "Documentation is what makes a company sellable. If you have to be there, the company has no value.",
          "A fully mature business should run for 90 days without you."
        ]},
        { h: "Getting processes documented", points: [
          "The most important step is to get started.",
          "Rank the processes that need fixing by importance.",
          "Record people doing the work on video.",
          "Have them talk it through while you record or dictate.",
          "Use AI to turn recordings into instructions and suggest best practices.",
          "Build a process map (steps, decisions, hand-offs) and test it on paper first."
        ]},
        { h: "Documentation → Metrics → Accountability", points: [
          "Simplify and combine overlapping work.",
          "Look for workflows you can make consistent and repeatable.",
          "Be specific about deliverables and how you'll measure them.",
          "Make it obvious whether a project is on track or off track.",
          "Give each area (account, creative, new business, strategy, operations) an owner who reports its numbers in a weekly meeting."
        ]},
        { h: "Problem → technology → value", points: [
          "For each burning need, name a solution (a tool, a hire, a partner) and the value it creates.",
          "Delegate to the lowest-cost person who can do the work well.",
          "When you hand off a role, spell out what the employee gets from it (clarity, empowerment, growth), how you'll transfer it, and what metric you'll track."
        ]}
      ],
      apply: [
        { id: "m7-top3", q: "What are the three operational priorities that most drive your growth?" },
        { id: "m7-success", q: "What does operational success look like on a Monday morning?" },
        { id: "m7-90", q: "Could the business run for 90 days without you? What would break first?" }
      ],
      terms: [
        ["Process map", "A diagram of the steps, decisions and hand-offs in a workflow."],
        ["Seat", "A clearly owned area of responsibility, with someone reporting its metrics."],
        ["90-day test", "A mature business can run for 90 days without the owner."],
        ["Least-cost delegation", "Giving a task to the lowest-cost person who can do it well."]
      ],
      quiz: [
        { q: "Why does documentation increase company value?", a: ["It looks professional", "It makes the company sellable without the founder", "It's legally required", "It reduces taxes"], c: 1 },
        { q: "What's the most important step in documenting processes?", a: ["Buying software", "Getting started", "Hiring a consultant", "Waiting until things slow down"], c: 1 }
      ],
      tools: ["process", "delegate"]
    },

    {
      id: "m8",
      num: "08",
      kind: "Module 8",
      title: "Being Bankable",
      subtitle: "Capital sources, valuation and the exit math",
      color: "#6b4c9a",
      bigIdea: "Buyers value companies on a multiple of EBITDA, so when you sell matters a lot.",
      summary: "Module 8 covers where growth capital comes from beyond your bank, how companies are valued, and what to do with the money from a sale. It also sets up the final growth plan deliverables.",
      sections: [
        { h: "Sources of capital", points: [
          "Banks. Ask faculty and peers which ones are friendly to small businesses.",
          "CDFIs (Community Development Financial Institutions). Many specialize by industry or community.",
          "Factoring: selling invoices for cash now, usually for a fee of about 0.5–3%.",
          "Trade associations and groups like ACG (Association for Corporate Growth) for industry data and connections."
        ]},
        { h: "Valuation", points: [
          "EBITDA shows how much the operating company makes, so it's the standard basis.",
          "Most buyers apply a multiple to EBITDA. Small-business multiples of about 3.4–5.5× were cited for 2022.",
          "Timing the sale is extremely important."
        ]},
        { h: "A rule of thumb for exit proceeds: 30 / 30 / 30 / 10", points: [
          "30% into alternative investments (talk with a wealth manager).",
          "30% set aside for taxes.",
          "30% back into the business, or the next one.",
          "10% for whatever you like."
        ]},
        { h: "Finishing the growth plan", points: [
          "The written growth plan.",
          "A three-slide growth plan pitch.",
          "A graduation confidence checklist and diagnostic."
        ]}
      ],
      apply: [
        { id: "m8-capital", q: "Which capital sources fit your growth plan, and how much do you need?" },
        { id: "m8-value", q: "Estimate your EBITDA and a valuation range. What would increase the multiple?" }
      ],
      terms: [
        ["CDFI", "Community Development Financial Institution: a mission-driven lender serving underserved markets."],
        ["Factoring", "Selling receivables to a third party for immediate cash, at a discount."],
        ["EBITDA multiple", "Valuation = EBITDA × a multiple based on industry, size and timing."]
      ],
      quiz: [
        { q: "Why is EBITDA used for valuation?", a: ["It's the largest number", "It shows what the operating company makes", "It includes taxes", "Banks require it"], c: 1 },
        { q: "In the 30/30/30/10 split, one 30% is reserved for…", a: ["Vacation", "Taxes", "Employees", "Marketing"], c: 1 }
      ],
      tools: ["valuation"]
    },

    {
      id: "m9",
      num: "09",
      kind: "Module 9",
      title: "Action for Growth",
      subtitle: "Pitch the plan, build the dashboard, use your network",
      color: "#b0592a",
      bigIdea: "Measure the outputs that matter on a set schedule, and make them visible.",
      summary: "The final module is about carrying out the plan: presenting it, building a dashboard of measurable outputs, standing up for your business, and connecting to the wider small-business support network.",
      sections: [
        { h: "Dashboards that drive behavior", points: [
          "Count outputs on a set schedule. For example: estimates sent (monthly), projects completed (weekly), performance against benchmark (monthly), revenue (weekly).",
          "Make the numbers visible so the team can compete against the goal, not against each other.",
          "Consider connecting AI to your own proposals, strategies and reports so it can answer and prioritize customer questions."
        ]},
        { h: "Advocating for your business", points: [
          "Get comfortable telling your growth story to buyers, lenders and partners.",
          "Turn content you already have (a podcast, case studies) into searchable assets on your website."
        ]},
        { h: "Keep building your network", points: [
          "SBA mentorship programs.",
          "Peer groups like EO (Entrepreneurs' Organization) and operating systems like EOS.",
          "Bid platforms for public-sector opportunities.",
          "Local colleges and student hiring platforms (such as Handshake) for interns.",
          "Chambers, industry councils and supplier-diversity groups.",
          "Low-cost ongoing financial education such as bootcamps and owner MBA programs."
        ]}
      ],
      apply: [
        { id: "m9-dash", q: "List 3–5 outputs for your dashboard, and how often you'll measure each." },
        { id: "m9-network", q: "Which two network resources will you join in the next 90 days?" },
        { id: "m9-pitch", q: "Your growth plan pitch in three slides: the opportunity, the plan, the ask." }
      ],
      terms: [
        ["Output metric", "A countable result of work (estimates sent, projects completed) tracked on a set schedule."],
        ["EOS", "Entrepreneurial Operating System: a framework of seats, scorecards and weekly meetings."],
        ["Growth plan pitch", "A short (three-slide) presentation of your growth plan."]
      ],
      quiz: [
        { q: "A good dashboard metric is…", a: ["A vague feeling", "A countable output tracked on a set schedule", "Annual revenue only", "Social media likes"], c: 1 }
      ],
      tools: ["dashboard"]
    }
  ],

  tools: {
    growth:    { title: "Growth Factors Compass",  blurb: "Score Management, Market and Money to see which factor is holding back growth, then draft and test your opportunity statement.", module: "m2" },
    pl:        { title: "P&L Waterfall",           blurb: "Watch revenue flow down to net profit, line by line, with common-size percentages.", module: "fsw" },
    variance:  { title: "Variance Coach",          blurb: "Baseline, goal, actual, variance: the four numbers for managing by the numbers.", module: "fsw" },
    cash:      { title: "Cash Pulse",              blurb: "Alive, healthy or dying? See how much cash comes in for every dollar out, and what collecting faster does.", module: "fsw" },
    zero:      { title: "Zero Point Runway",       blurb: "Set your zero point (cash minus N payrolls) and see how many weeks of runway you have.", module: "fsw" },
    markup:    { title: "Overhead-Absorbing Price", blurb: "Price a job so it pays its share of overhead before it makes profit.", module: "fsw" },
    breakeven: { title: "Break-Even Chart",        blurb: "Find the point where you cross from red to black.", module: "fsw" },
    season:    { title: "Seasonality Heatmap",     blurb: "Paste 3–5 years of monthly revenue and spot your peak and low months.", module: "fsw" },
    ratios:    { title: "Balance Sheet Scale",     blurb: "Assets = Liabilities + Equity, with leverage, current and quick ratios.", module: "m3" },
    credit:    { title: "5 C's Lender Lens",       blurb: "Rate yourself the way a lender would, and see your credit profile as a radar chart.", module: "lender" },
    delegate:  { title: "Delegation Builder",      blurb: "Write a complete hand-off: responsibilities, results, authority, observation, feedback.", module: "m5" },
    journey:   { title: "Buyer's Journey Mapper",  blurb: "Five stages, two lanes (what they do and what you do), with gaps flagged.", module: "m6" },
    classify:  { title: "Worker Classification Check", blurb: "A quick self-check of employee vs. contractor signals. Not legal advice.", module: "legal" },
    process:   { title: "Need → Solution → Value", blurb: "Turn burning operational problems into solutions, owners and value created.", module: "m7" },
    valuation: { title: "EBITDA Valuation & 30/30/30/10", blurb: "Estimate what your business might sell for, and see how the proceeds would split.", module: "m8" },
    dashboard: { title: "Output Dashboard Designer", blurb: "Choose your output metrics and schedules, and see a mock weekly scorecard.", module: "m9" }
  }
};
