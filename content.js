/* =====================================================================
   YOUR PORTFOLIO CONTENT  —  this is the ONLY file you need to edit.
   ---------------------------------------------------------------------
   Rules so nothing breaks:
   • Keep text inside "quotes". If your text needs a quote, use ’ or \"
   • Every item in a list ends with a comma.
   • To hide a section, make its list empty:  samples: [],
   • PRIVACY: never type a client name, lead name, email, phone, address,
     or deal amount here. Describe the client by industry instead.
   ===================================================================== */

window.SITE = {
  name: "Mark Anthony Joelata",
  initials: "MJ",
  photo: "images/me.jpg",          // leave "" to show initials instead
  role: "Virtual Executive Assistant for US Businesses",
  location: "Philippines · Works US business hours",

  headline: "One point of contact. A whole team behind it.",
  subheadline:
    "I take the inbox, calendar, CRM, follow-ups and projects off your plate — and when you need more hands for calls, social media or SEO, my vetted specialists step in behind me. You only ever deal with me.",

  // ---- Contact (your email & phone are intentionally NOT shown on the site) ----
  bookingLink: "https://calendly.com/markanthony-joelata/30min",
  googleForm: "https://docs.google.com/forms/d/e/1FAIpQLScWMCjejxzI5nXELjQkrh9um7gXT_YTjTiKvxE71aQ3CXC96A/viewform",
  formEndpoint: "",                // OR a Formspree link instead. If googleForm is filled in, this is ignored.
  linkedin: "https://www.linkedin.com/in/mark-anthony-joelata-6901b6210/",

  // ---- Company identification (Leadfeeder). Paste only the tracker ID, e.g. "ywVkO4X2abc7Z6Bj". "" = off. ----
  leadfeederId: "YEgkB8ljxOw4ep3Z",

  // ---- Lead magnet (slide-in offer). Set form: "" to turn it off. ----
  leadMagnet: {
    title: "The Delegation Playbook",
    text: "75 tasks US business owners hand off first, a 15-minute time audit and an ROI worksheet. Free PDF.",
    button: "Send me the free playbook",
    form: "https://docs.google.com/forms/d/e/1FAIpQLScnenI7rnrvJn1ZdZG_6UFFU7WQgrfntSbMnIl4mn0f4bCL6Q/viewform",
    pdf: "files/delegation-playbook.pdf",   // shown as a Download button right after someone signs up
  },

  stats: [
    { value: "10+", label: "years in operations & client support" },
    { value: "US", label: "business owners, executives & brokers" },
    { value: "10,000+", label: "agents supported in a training program" },
    { value: "1", label: "point of contact for your whole workload" },
  ],

  painPoints: [
    "Your inbox and calendar run your day instead of you.",
    "Leads come in, but follow-up slips through the cracks.",
    "Your CRM is messy, so nobody trusts the data.",
    "Projects stall because no one owns the next step.",
    "You need help with calls, marketing or admin — but don’t want to manage five freelancers.",
  ],

  services: [
    {
      title: "Executive & Admin Support",
      text: "Inbox triage, calendar ownership across time zones, travel, documents, and follow-up on every action item.",
      tags: ["Calendar", "Inbox", "Docs"],
    },
    {
      title: "Operations & Project Coordination",
      text: "SOPs, task tracking, status reports and stakeholder updates so projects move without you chasing them.",
      tags: ["Asana", "Monday.com", "Reporting"],
    },
    {
      title: "CRM & Systems Administration",
      text: "Clean pipelines, data hygiene, automations and dashboards in the CRM you already use.",
      tags: ["Zoho One", "HubSpot", "Salesforce", "Follow Up Boss", "Zapier"],
    },
    {
      title: "Business Development & Appointment Setting",
      text: "Prospect lists, outreach, cold calling and booked appointments. I plan and manage the campaign; a dedicated caller on my team works the phones.",
      tags: ["Team-supported", "Lead Gen", "Scheduling"],
    },
    {
      title: "Marketing Operations (Social & SEO)",
      text: "Content calendars, social media and SEO campaigns. I run the project and report to you; specialists on my team handle production.",
      tags: ["Team-supported", "Canva", "Mailchimp"],
    },
    {
      title: "Onboarding & Training Admin",
      text: "Onboarding/offboarding checklists, training schedules and participant communications for growing teams.",
      tags: ["Onboarding", "Training"],
    },
  ],

  howIWork: [
    { title: "Discovery call", text: "30 minutes to understand your business, your bottlenecks and what “done” looks like." },
    { title: "Plan", text: "I map tasks, tools, access and priorities into a simple written plan you approve." },
    { title: "Execute", text: "I own delivery. Where a task needs a specialist, I assign and supervise them — you still talk only to me." },
    { title: "Report", text: "Weekly summary of what was done, what’s next and what needs your decision." },
  ],

  // Only promise what you actually do. Edit freely.
  privacy: [
    { title: "NDA-ready", text: "Happy to sign your NDA or confidentiality agreement before access is shared." },
    { title: "Your data stays yours", text: "Client information is never shared between clients, and I never publish client names or details." },
    { title: "Least-privilege access", text: "I ask only for the access a task needs, through your accounts or a password manager — never shared logins over chat." },
    { title: "Team under the same rules", text: "Anyone assisting me works under confidentiality terms and only sees what their task requires." },
    { title: "2FA & clean offboarding", text: "Two-factor authentication on every account, and all access handed back when an engagement ends." },
  ],

  // Anonymised by design — industry, not client name. No dates, so it reads as a portfolio, not a timeline.
  experience: [
    { client: "US Financial Services Firm", role: "Executive Assistant", points: ["Scheduling, account management and daily operations across multiple time zones.", "Client correspondence, documentation and follow-up on executive priorities."] },
    { client: "Business Consultancy", role: "Executive Assistant & Operations Coordinator", points: ["Supported a Senior Vice President with calendar, communications and priorities.", "Coordinated business development initiatives and stakeholder follow-up."] },
    { client: "US Technology Company", role: "Executive Assistant to CEO & Chief of Staff", points: ["Primary liaison between leadership and an offshore technology team.", "Ran special projects, documentation and stakeholder updates."] },
    { client: "National Real Estate Brokerage", role: "Administrative Support Analyst", points: ["Supported a team of 13 business brokers with admin, marketing and operations.", "Administered a training program for a network of 10,000+ agents."] },
    { client: "Real Estate Investment Company", role: "Executive Assistant", points: ["Executive calendar, client scheduling and CRM data integrity.", "Lead generation, client relationships and social media content."] },
    { client: "Property Maintenance Company", role: "Executive Assistant", points: ["CRM administration, invoicing workflows and scheduling.", "Supported call center admin operations and reporting."] },
    { client: "Real Estate Brokerage", role: "Growth Advisor", points: ["Agent recruitment, lead management and onboarding.", "Performance tracking and leadership reporting."] },
    { client: "BPO Industry (7 years)", role: "Team Leader · Customer Service · Operations", points: ["Supported US and Australian clients in high-volume environments.", "Coached new hires and monitored team metrics."] },
  ],

  // SAMPLE WORK — upload ONLY images you have already redacted IN THE IMAGE FILE
  // (black boxes, not blur — a blur can sometimes be reversed). See GUIDE.md.
  // Example: { title: "CRM pipeline cleanup", text: "Rebuilt stages and automations.", image: "images/sample-crm.png" },
  // Optional: badge: "Demo data" (label on the card), link: "files/x.pdf" (what opens on click; default = the image).
  samples: [
    { title: "Weekly Executive Report", text: "The one-page report I send every Friday: KPIs, what got done, what's in progress, and the decisions only you can make, each with my recommendation.", image: "images/sample-weekly-report.png", badge: "Demo data" },
    { title: "CRM Pipeline Build", text: "A seller-leads pipeline I set up and maintain: clear stages, source tags, next tasks on every card and zero duplicates, so no lead goes cold.", image: "images/sample-crm-pipeline.png", badge: "Demo data" },
    { title: "SOP: 5-Minute Lead Intake", text: "How I document a process so anyone on the team can run it: trigger, owner, tools, timed steps, daily quality check and clear escalation rules.", image: "images/sample-sop.png", badge: "Demo data" },
    { title: "SOP: Executive Inbox Triage", text: "Written for a real brokerage owner's assistant: open-another-mailbox setup, a 6-question folder rule, red-flag and phishing handling, and an end-of-shift report template.", image: "images/sop-inbox-triage.png", badge: "Real SOP · details removed", link: "files/sop-inbox-triage.pdf" },
    { title: "SOP: Executive Calendar Management", text: "How every event gets complete details in the executive's time zone, how to reschedule on their behalf, and how to flag conflicts before they notice.", image: "images/sop-calendar-management.png", badge: "Real SOP · details removed", link: "files/sop-calendar-management.pdf" },
    { title: "SOP: Business Phone System", text: "Team-wide guide for Ooma Office on Windows, Mac, Android and iOS: setup, transfers, voicemail, calling modes, standard practices and troubleshooting.", image: "images/sop-phone-system.png", badge: "Real SOP · details removed", link: "files/sop-phone-system.pdf" },
    { title: "Owner Lead Response & Follow-Up Scripts", text: "Reply scripts for every type of owner response, a 48-hour / Day 5 / Day 10 follow-up system and no-wait decision rules, all built to book the call.", image: "images/sop-response-scripts.png", badge: "Real playbook · details removed", link: "files/sop-response-scripts.pdf" },
    { title: "SOP: Owner Onboarding & Tenant Leasing (Rentvine)", text: "Two end-to-end workflows for a multi-office property management team: owner onboarding to signed agreement, and application to active lease, with clear handoffs.", image: "images/sop-owner-onboarding-leasing.png", badge: "Real SOP · details removed", link: "files/sop-owner-onboarding-leasing.pdf" },
    { title: "For-Rent-by-Owner Cold Call Script", text: "Opener, discovery questions, booking bridge, nine objection handlers, voicemail, follow-up email and same-day logging rules for an outbound calling team.", image: "images/sop-owner-cold-call-script.png", badge: "Real playbook · details removed", link: "files/sop-owner-cold-call-script.pdf" },
    { title: "Time-Blocked Executive Calendar", text: "How I run an executive's week: protected deep work, batched calls, buffers between meetings and personal time that never gets double-booked.", image: "images/sample-calendar.png", badge: "Demo data" },
    { title: "Cold-Call Copilot: Lead Queue", text: "Custom tool I built for a property management client: paste raw leads from spreadsheets, Zillow or Facebook and it cleans, de-duplicates and queues them for calling. Demo data, details blurred.", image: "images/sample-call-copilot-queue.png" },
    { title: "Cold-Call Copilot: Live Call Console", text: "Guided script, objection handling, skip-trace notes and one-click call logging, so every caller books appointments the same way. Demo data, details blurred.", image: "images/sample-call-copilot-full.png" },
    { title: "Lead Magnet: The Delegation Playbook", text: "A 5-page guide I wrote and designed to turn website visitors into email leads: time audit, 75 delegable tasks and an ROI worksheet. Click to read it.", image: "images/sample-playbook-cover.png", badge: "Free download", link: "files/delegation-playbook.pdf" },
  ],

  tools: ["Zoho One", "Salesforce", "HubSpot", "Follow Up Boss", "Monday.com", "Asana", "Trello", "Mailchimp", "Calendly", "RingCentral", "Zapier", "Canva", "Google Workspace", "Microsoft Office"],

  industries: ["Real Estate Brokerages", "Property Management", "Real Estate Investors", "Financial Services", "Mortgage & Lending", "Tech Startups", "Home & Property Services", "Consulting Firms"],

  credentials: ["B.S. Business Administration", "Lean Six Sigma Yellow Belt (Trained)"],

  // Add real testimonials only, with the person’s permission. First name + industry is enough.
  // Example: { quote: "Mark keeps my week running.", by: "Broker, US real estate" },
  testimonials: [],

  faq: [
    { q: "Do you work with other clients?", a: "Yes — openly. Each client gets agreed dedicated hours, a clear response time, and strict separation of data. You’ll always know when I’m available." },
    { q: "Who will I communicate with?", a: "Only me. If part of your project is handled by a specialist on my team, I brief, supervise and quality-check their work before it reaches you." },
    { q: "What time zone do you work in?", a: "I’m based in the Philippines and work US business hours." },
    { q: "Will you sign an NDA?", a: "Yes, before any access or data is shared." },
    { q: "How do we start?", a: "Book a free discovery call. If we’re a fit, I’ll send a short plan and we can start within the week." },
  ],
};
