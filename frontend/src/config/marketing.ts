const plans = [
  {
    name: "Starter",
    price: "$6",
    unit: "per employee/month",
    description: "Essential HR tools for small teams getting started.",
    features: [
      "Core HR and employee records",
      "Time-off management",
      "Basic reporting",
      "Mobile app access",
      "Email support",
    ],
  },
  {
    name: "Growth",
    price: "$12",
    unit: "per employee/month",
    description: "Advanced features for scaling organizations.",
    features: [
      "Everything in Starter",
      "Performance management",
      "Payroll integration",
      "Recruitment and onboarding",
      "Advanced analytics",
      "Priority support",
    ],
    isPopular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    unit: "",
    description: "Tailored solutions for enterprise teams.",
    features: [
      "Everything in Growth",
      "Multi-country payroll",
      "Dedicated customer success manager",
      "Custom integrations",
      "White-label options",
      "24/7 support",
    ],
  },
];

export const marketingConfig = {
  name: "HRMS Pro",
  description:
    "An enterprise multi-tenant HR and payroll platform with AI-powered workforce insights, smart HR workflow automation, and a conversational HR assistant, alongside core HR, attendance, leave, performance, and recruitment tools.",
  url: "https://ebayflow.com",
  ogImage: "https://hrmspro.online/mockups/dashboard.png",
  links: {
    twitter: "",
    github: "",
  },
  contact: {
    email: "info@hrmspro.online",
    phone: "+918881781203",
    responseTime: "Within 24 business hours",
    address: {
      line1: "Sector 4",
      city: "Noida",
      postcode: "",
      country: "India",
    },
  },
  mainNav: [
    { title: "Features", href: "/features" },
    { title: "Pricing", href: "/pricing" },
    { title: "Integrations", href: "/integrations" },
    { title: "About", href: "/about" },
    { title: "Blog", href: "/blog" },
    { title: "Domain for Sale", href: "/domain-for-sale" },
  ],
  hero: {
    badge: "HRMS Pro · HR and Payroll",
    title: "The AI-powered HR platform for",
    titleAccent: "growing businesses",
    description:
      "Bring core HR, payroll, attendance and leave, performance, and recruitment together. Use AI-assisted workforce insights and workflow automation to support your HR team.",
    cta: "Get a Free Demo",
    secondaryCta: "Explore Features",
  },
  services: [
    {
      title: "Core HR & Employee Management",
      description:
        "Keep employee information and essential people operations together in one HR platform.",
      icon: "Users",
    },
    {
      title: "Payroll & Payslip Automation",
      description:
        "Manage payroll workflows and provide employees with access to their payslips.",
      icon: "Wallet",
    },
    {
      title: "Attendance, Leave & Shifts",
      description:
        "Coordinate time and attendance, leave management, and shift planning.",
      icon: "CalendarDays",
    },
    {
      title: "AI HR Copilot",
      description:
        "Ask workforce questions, explore predictive insights, and get help with recurring HR workflows through the HRMS Pro AI Assistant.",
      icon: "Sparkles",
    },
    {
      title: "Performance Management",
      description:
        "Support performance reviews and ongoing employee development.",
      icon: "BarChart3",
    },
    {
      title: "Recruitment & Applicant Tracking",
      description:
        "Organize recruitment workflows and applicant tracking alongside your HR operations.",
      icon: "UserPlus",
    },
  ],
  featureSection: {
    badge: "HRMS Pro Capabilities",
    title: "A connected platform for",
    titleAccent: "your people operations",
    description:
      "Manage the core HR workflows teams rely on, from employee records and payroll to attendance, performance, and recruitment.",
    bento: {
      seo: {
        badge: "One HR platform",
        title: "People operations in one place",
        description:
          "Bring core HR, payroll, attendance, leave, performance, and recruitment workflows together.",
        cta: "Request a walkthrough",
      },
      uptime: {
        title: "Built for multi-tenant teams",
        description:
          "HRMS Pro is an enterprise multi-tenant platform for managing HR and payroll workflows.",
      },
    },
  },
  aiSection: {
    badge: "HRMS Pro AI",
    title: "Intelligence that helps HR teams",
    titleAccent: "move forward",
    description:
      "Explore AI-assisted insights, routine workflow automation, compliance guidance, and conversational access to workforce information.",
    capabilities: [
      {
        title: "Predictive workforce insights",
        description:
          "Surface patterns related to attrition risk, skills gaps, and hiring demand so teams can investigate trends and plan ahead.",
        icon: "BarChart3",
      },
      {
        title: "Smart workflow automation",
        description:
          "Assist recurring tasks such as leave approvals, offer letters, and onboarding checklists with intelligent workflows.",
        icon: "CalendarDays",
      },
      {
        title: "Global compliance guidance",
        description:
          "Get AI-assisted guidance for multi-country compliance, payroll regulations, and localized benefits.",
        icon: "CheckCircle",
      },
      {
        title: "Conversational HR assistance",
        description:
          "Ask workforce questions and request HR summaries through the HRMS Pro AI Assistant.",
        icon: "MessageSquare",
      },
    ],
  },
  howItWorks: {
    badge: "Product walkthrough",
    title: "See how HRMS Pro",
    titleAccent: "fits your team",
    description: "Request a demo to discuss your HR workflows.",
    steps: [],
  },
  pricing: {
    monthly: plans,
    yearly: plans,
    section: {
      badge: "Published plans",
      title: "Plans for",
      titleAccent: "growing teams",
      description:
        "Published pricing is per employee/month for Starter and Growth. Enterprise pricing is available on request.",
      guaranteeBadge: "",
      trustSignals: [],
      ctaText: "Need a tailored plan?",
      ctaLinkText: "Contact sales",
    },
    guarantees: [],
    faqs: [
      {
        q: "What does HRMS Pro include?",
        a: "HRMS Pro brings together core HR, payroll, attendance and leave management, performance management, recruitment, and an AI HR Copilot.",
      },
      {
        q: "How is pricing structured?",
        a: "The published plans are Starter at $6 per employee/month, Growth at $12 per employee/month, and custom pricing for Enterprise.",
      },
      {
        q: "How can I see the platform?",
        a: "Request a free demo through the HRMS Pro website to discuss a product walkthrough.",
      },
    ],
  },
  testimonials: {
    badge: "",
    title: "",
    titleAccent: "",
    description: "",
    items: [],
  },
  featurePage: {
    sections: [
      {
        id: "core-hr",
        icon: "Users",
        title: "Core HR & Employee Management",
        description:
          "Manage employee records and core people operations in a centralized HR platform.",
        features: [
          {
            icon: "Users",
            title: "Employee records",
            description:
              "Keep employee information organized for your HR workflows.",
          },
          {
            icon: "Users",
            title: "Organization management",
            description:
              "Support the structure and day-to-day administration of your workforce.",
          },
        ],
      },
      {
        id: "payroll",
        icon: "Wallet",
        title: "Payroll & Payslip Automation",
        description:
          "Manage payroll operations and payslip access as part of your HR workflow.",
        features: [
          {
            icon: "Wallet",
            title: "Payroll workflows",
            description:
              "Coordinate payroll tasks alongside employee information.",
          },
          {
            icon: "FileText",
            title: "Payslip access",
            description:
              "Provide employees with access to generated payslips.",
          },
        ],
      },
      {
        id: "attendance-leave",
        icon: "CalendarDays",
        title: "Attendance, Leave & Shift Management",
        description:
          "Coordinate time and attendance, employee leave, and shift schedules.",
        features: [
          {
            icon: "Clock",
            title: "Attendance tracking",
            description:
              "Track attendance as part of workforce administration.",
          },
          {
            icon: "CalendarDays",
            title: "Leave and shifts",
            description:
              "Manage leave workflows and shift planning.",
          },
        ],
      },
      {
        id: "ai-copilot",
        icon: "Sparkles",
        title: "AI HR Copilot",
        description:
          "Use AI assistance for predictive workforce insights, recurring HR workflows, compliance guidance, and conversational access to workforce information.",
        features: [
          {
            icon: "BarChart3",
            title: "Predictive workforce insights",
            description:
              "Surface patterns in attrition risk, skills gaps, and hiring demand for HR teams to review.",
          },
          {
            icon: "Sparkles",
            title: "Smart HR workflow automation",
            description:
              "Assist with recurring tasks such as leave approvals, offer letters, and onboarding checklists.",
          },
          {
            icon: "CheckCircle",
            title: "Compliance guidance",
            description:
              "Get AI-assisted guidance for multi-country compliance, payroll regulations, and localized benefits.",
          },
          {
            icon: "MessageSquare",
            title: "Conversational HR assistance",
            description:
              "Ask workforce questions and request HR summaries through the HRMS Pro AI Assistant.",
          },
        ],
      },
      {
        id: "performance",
        icon: "BarChart3",
        title: "Performance Management",
        description:
          "Support performance reviews and ongoing employee development.",
        features: [
          {
            icon: "ClipboardCheck",
            title: "Performance reviews",
            description:
              "Organize employee review workflows.",
          },
          {
            icon: "CheckCircle",
            title: "Development conversations",
            description:
              "Support structured discussions about employee progress.",
          },
        ],
      },
      {
        id: "recruitment",
        icon: "UserPlus",
        title: "Recruitment & Applicant Tracking",
        description:
          "Coordinate hiring workflows and applicant tracking with your HR operations.",
        features: [
          {
            icon: "Users",
            title: "Applicant tracking",
            description:
              "Keep recruitment activity organized through an applicant workflow.",
          },
          {
            icon: "CheckCircle",
            title: "Hiring workflows",
            description:
              "Manage recruitment steps alongside your employee operations.",
          },
        ],
      },
    ],
    comparison: {
      headers: ["Capability", "Starter", "Growth", "Enterprise"],
      rows: [
        ["Core HR & Employee Records", "Included", "Included", "Included"],
        ["Time-Off Management", "Included", "Included", "Included"],
        ["Performance Management", "—", "Included", "Included"],
        ["Payroll Integration", "—", "Included", "Included"],
        ["Recruitment & Onboarding", "—", "Included", "Included"],
        ["Multi-Country Payroll", "—", "—", "Included"],
        ["Custom Integrations", "—", "—", "Available"],
      ],
    },
  },
  integrationsPage: {
    categories: [
      {
        title: "APIs & Workflow Connections",
        items: [
          {
            name: "REST API",
            description:
              "Connect HRMS Pro with other systems using its developer API.",
            icon: "Code",
            status: "Available",
            features: ["Developer endpoints", "HR data access"],
          },
          {
            name: "Custom Webhooks",
            description:
              "Connect workflow events to other services with webhooks.",
            icon: "Link2",
            status: "Available",
            features: ["Event-based connections"],
          },
          {
            name: "CSV & Excel",
            description:
              "Exchange workforce data through spreadsheet imports and exports.",
            icon: "FileText",
            status: "Available",
            features: ["CSV export", "Excel export"],
          },
        ],
      },
      {
        title: "Workforce & Operations",
        items: [
          {
            name: "Biometric Device APIs",
            description:
              "Connect supported attendance devices through biometric device APIs.",
            icon: "Clock",
            status: "Available",
            features: ["Attendance data sync"],
          },
          {
            name: "SMTP Email",
            description:
              "Use an SMTP email gateway for HRMS Pro communications.",
            icon: "Mail",
            status: "Available",
            features: ["Automated email gateway"],
          },
          {
            name: "Google Analytics & Tag Manager",
            description:
              "The HRMS Pro website lists Google Analytics 4 and Google Tag Manager support.",
            icon: "BarChart3",
            status: "Available",
            features: ["Google Analytics 4", "Google Tag Manager"],
          },
        ],
      },
    ],
  },
  aboutPage: {
    values: [
      {
        icon: "Target",
        title: "Useful by design",
        description:
          "Focus on practical HR and payroll workflows for growing organizations.",
      },
      {
        icon: "Heart",
        title: "People first",
        description:
          "Support HR teams and employees throughout everyday people operations.",
      },
      {
        icon: "Users",
        title: "Connected work",
        description:
          "Bring employee, attendance, payroll, performance, and recruitment workflows together.",
      },
      {
        icon: "Award",
        title: "Thoughtful automation",
        description:
          "Use automation and AI assistance to support routine HR work.",
      },
    ],
    milestones: [],
  },
  faqPage: {
    categories: [
      {
        name: "HRMS Pro",
        questions: [
          {
            q: "What is HRMS Pro?",
            a: "HRMS Pro is an enterprise multi-tenant HR and payroll platform for managing core HR, payroll, attendance and leave, performance, and recruitment.",
          },
          {
            q: "What HR workflows does it cover?",
            a: "The platform covers employee management, payroll and payslips, attendance, leave and shifts, performance reviews, recruitment, and AI-assisted HR workflows.",
          },
          {
            q: "What can the HRMS Pro AI Assistant help with?",
            a: "The HRMS Pro website describes predictive workforce insights for attrition risks, skills gaps, and hiring demand; workflow assistance for recurring HR tasks; and guidance related to compliance, payroll regulations, and localized benefits.",
          },
          {
            q: "What integrations are listed?",
            a: "The HRMS Pro website lists REST APIs, webhooks, CSV and Excel data exchange, SMTP email, biometric device APIs, Google Analytics 4, and Google Tag Manager.",
          },
          {
            q: "Where can I see pricing?",
            a: "Starter and Growth are published per-employee monthly plans; Enterprise pricing is custom. See the Pricing page for details.",
          },
        ],
      },
    ],
  },
  contactPage: {
    badge: "Contact HRMS Pro",
    title: "Get in",
    titleAccent: "Touch",
    description:
      "Contact the HRMS Pro team to discuss the platform or request a walkthrough.",
    form: {
      title: "Request a walkthrough",
      fields: {
        name: { label: "Full Name", placeholder: "Your name" },
        email: { label: "Work Email", placeholder: "you@company.com" },
        company: { label: "Company Name", placeholder: "Your organization" },
        subject: {
          label: "Subject",
          placeholder: "Select a topic",
          options: [
            { label: "Product demo", value: "demo" },
            { label: "Pricing", value: "pricing" },
            { label: "Other", value: "other" },
          ],
        },
        message: { label: "Message", placeholder: "How can we help?" },
      },
      cta: "Email HRMS Pro",
      loadingCta: "Preparing email...",
      success: "Your email app is ready to send your message.",
    },
    info: {
      title: "Contact Information",
      hours: {
        title: "Response Time",
        detail: "Within 24 business hours",
        weekend: "Contact the HRMS Pro team by email or phone.",
      },
      immediate: {
        title: "Request a Demo",
        description:
          "See HRMS Pro in action with a personalized product walkthrough.",
        linkText: "Book your free demo",
      },
    },
  },
  trustSignals: [],
  logos: [
    { name: "REST API", color: "text-emerald-500" },
    { name: "Webhooks", color: "text-emerald-500" },
    { name: "CSV & Excel", color: "text-emerald-500" },
    { name: "SMTP Email", color: "text-emerald-500" },
    { name: "Biometric Devices", color: "text-emerald-500" },
    { name: "Google Analytics 4", color: "text-emerald-500" },
    { name: "Google Tag Manager", color: "text-emerald-500" },
  ],
  ctaSection: {
    badge: "Explore HRMS Pro",
    title: "Bring your HR workflows",
    titleAccent: "together",
    description:
      "Explore a connected platform for core HR, payroll, attendance, leave, performance, and recruitment.",
    primaryCta: "Get a Free Demo",
    secondaryCta: "Explore Features",
    benefits: ["Core HR", "Payroll", "Attendance & Leave", "AI HR Copilot"],
  },
  audit: {
    badge: "Product walkthrough",
    title: "See HRMS Pro",
    titleAccent: "in action",
    description:
      "Share your details in an email request to ask the HRMS Pro team about a product walkthrough.",
    features: [
      {
        icon: "Users",
        title: "Discuss your HR workflows",
        description:
          "Tell the team about your HR, payroll, attendance, or recruitment needs.",
      },
      {
        icon: "CalendarDays",
        title: "Request a product walkthrough",
        description:
          "Ask about the HRMS Pro features relevant to your organization.",
      },
    ],
    form: {
      title: "Request a Free HRMS Demo",
      description:
        "Enter your work contact details. Your email app will open with a prefilled request for you to review and send.",
      successTitle: "Email request prepared",
      successDescription:
        "Your email app should open with your demo request. Send the message there to contact HRMS Pro.",
      fields: {
        name: { label: "Full Name", placeholder: "Your name" },
        email: { label: "Work Email", placeholder: "you@company.com" },
        business: { label: "Company Name", placeholder: "Your organization" },
        employees: { label: "Employee Count", placeholder: "e.g. 50" },
      },
      cta: "Prepare Demo Request",
      loadingCta: "Preparing...",
      guarantees: [],
    },
  },
  footer: {
    description:
      "An enterprise HR and payroll platform with AI-assisted insights and automation for growing teams.",
    copyright: "© 2026 HRMS Pro. All rights reserved.",
    status: "",
    globalOps: "",
    links: {
      platform: [
        { label: "Features", href: "/features" },
        { label: "Pricing", href: "/pricing" },
        { label: "Integrations", href: "/integrations" },
      ],
      engine: [
        { label: "Documentation", href: "https://hrmspro.online/resources" },
        { label: "Blog", href: "/blog" },
        { label: "FAQ", href: "/faq" },
      ],
      company: [
        { label: "About", href: "/about" },
        { label: "Contact", href: "/contact" },
        { label: "Domain for Sale", href: "/domain-for-sale" },
      ],
      compliance: [
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Terms of Service", href: "/terms" },
      ],
    },
  },
  blogPosts: [
    {
      category: "Payroll",
      date: "May 22, 2026",
      title: "Payroll automation and accuracy",
      excerpt:
        "Explore how automated tax calculations, deductions, and payment workflows can support more consistent payroll operations.",
      href: "https://hrmspro.online/blog/automating-payroll-2026",
    },
    {
      category: "Employee Experience",
      date: "May 18, 2026",
      title: "A practical guide to modern employee onboarding",
      excerpt:
        "Ideas for creating structured onboarding journeys and a consistent employee experience from day one.",
      href: "https://hrmspro.online/blog/modern-employee-onboarding-2026",
    },
    {
      category: "Workforce Technology",
      date: "May 14, 2026",
      title: "Attendance with geofencing and biometrics",
      excerpt:
        "Learn about location-aware and biometric attendance options for distributed and on-site teams.",
      href: "https://hrmspro.online/blog/geo-fencing-attendance-2026",
    },
  ],
};
