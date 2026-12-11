/**
 * EliteAssist – Centralized Membership Plans Data
 * Proposed launch configurations in INR (editable prior to public launch).
 */
window.ELITEASSIST_MEMBERSHIPS = [
  {
    id: 1,
    slug: 'essential',
    number: '01',
    name: 'Essential',
    badge: '',
    subtitle: 'Occasional personal assistance, thoughtfully arranged when you need it.',
    positioning: 'A simple starting point for occasional personal assistance.',
    monthlyPrice: 999,
    annualPrice: 9990,
    monthlyRequestLimit: 'Up to 2 assistance requests per membership month',
    heroImage: 'assets/images/membership/plan-essential.jpg',
    overview:
      'Essential is designed as a calm introduction to EliteAssist for individuals who manage most of their schedule independently yet appreciate having dependable coordination available for occasional dining tables, appointments, or thoughtful personal tasks.',
    idealFor:
      'Individuals who occasionally need personal assistance for select dining reservations, routine scheduling, or one-off personal requests.',
    benefits: [
      'Standard request coordination',
      'Basic dining and appointment assistance',
      'General personal request assistance',
      'Email enquiry channel',
      'Standard request priority'
    ],
    benefitCategories: [
      {
        category: 'Personal Assistance',
        items: [
          'General personal request assistance up to your monthly allowance',
          'Basic appointment scheduling and calendar reminders'
        ]
      },
      {
        category: 'Lifestyle Coordination',
        items: [
          'Standard restaurant research and reservation coordination',
          'Simple gift or everyday errand coordination'
        ]
      },
      {
        category: 'Communication & Priority',
        items: [
          'Dedicated email enquiry channel',
          'Standard membership request priority'
        ]
      }
    ],
    priorityLevel: 'Standard Priority',
    dedicatedCoordinator: 'Shared Concierge Desk',
    allowanceDetails: {
      monthlyAllowance: 'Up to 2 assistance requests per membership month',
      countingRule: 'Each distinct personal or lifestyle requirement submitted counts as one request; multi-part or complex tasks are scoped before proceeding.',
      coordinatorModel: 'Handled by the EliteAssist Concierge Desk via email enquiry.',
      priority: 'Standard request queue.',
      additionalPolicy: 'Unused monthly requests do not automatically roll over. Additional requests may be arranged at separately agreed charges.'
    },
    billingDetails: {
      note: 'Proposed launch pricing in INR. Third-party costs (bookings, purchases, or service fees) and applicable taxes are additional.'
    },
    faqs: [
      {
        question: 'What does the Essential membership include?',
        answer: 'Essential includes up to 2 coordination requests per membership month for standard personal requests, basic dining, and appointment assistance via our email enquiry channel.'
      },
      {
        question: 'How many requests can I submit each month?',
        answer: 'You may submit up to 2 distinct assistance requests per membership month under the proposed Essential configuration.'
      },
      {
        question: 'What happens if I reach my monthly allowance?',
        answer: 'Once your 2 monthly requests are used, additional requests may be requested at separately agreed charges or deferred to your next membership month.'
      },
      {
        question: 'Are restaurant bills or third-party purchases included?',
        answer: 'No. The membership fee covers EliteAssist coordination only; third-party bookings, products, and applicable taxes are always additional.'
      },
      {
        question: 'Can I upgrade or change my plan later?',
        answer: 'Plan change, renewal, and cancellation terms are subject to the final approved membership agreement at launch.'
      }
    ],
    relatedPlans: ['classic', 'premium', 'prestige'],
    ctaTitle: 'Begin Your EliteAssist Membership Journey.',
    ctaDescription:
      'Enquire about the proposed Essential plan to start with thoughtful, occasional personal assistance.'
  },
  {
    id: 2,
    slug: 'classic',
    number: '02',
    name: 'Classic',
    badge: '',
    subtitle: 'Steady everyday support for dining, shopping, and personal schedules.',
    positioning: 'Everyday assistance for a more organized lifestyle.',
    monthlyPrice: 1999,
    annualPrice: 19990,
    monthlyRequestLimit: 'Up to 5 assistance requests per membership month',
    heroImage: 'assets/images/membership/plan-classic.jpg',
    overview:
      'Classic expands your monthly allowance and introduces broader lifestyle coordination—covering regular dining reservations, personal shopping, gift sourcing, and day-to-day appointments with higher priority than Essential.',
    idealFor:
      'People who regularly coordinate dining, shopping, gifting, and personal appointments and want a dependable monthly rhythm of support.',
    benefits: [
      'Everything in Essential',
      'Dining and reservation coordination',
      'Personal shopping and gift assistance',
      'Appointment coordination',
      'Priority over Essential requests'
    ],
    benefitCategories: [
      {
        category: 'Personal Assistance',
        items: [
          'Everything included in the Essential tier',
          'Regular appointment and weekly schedule coordination'
        ]
      },
      {
        category: 'Lifestyle Coordination',
        items: [
          'Curated dining recommendations and reservation coordination',
          'Personal shopping shortlists and thoughtful gift sourcing'
        ]
      },
      {
        category: 'Communication & Priority',
        items: [
          'Priority handling ahead of Essential requests',
          'Consistent follow-through on everyday arrangements'
        ]
      }
    ],
    priorityLevel: 'Priority Over Essential',
    dedicatedCoordinator: 'Shared Concierge Desk',
    allowanceDetails: {
      monthlyAllowance: 'Up to 5 assistance requests per membership month',
      countingRule: 'Each distinct dining, shopping, gifting, or appointment task counts as one request; multi-step arrangements are confirmed in advance.',
      coordinatorModel: 'Coordinated through the EliteAssist Concierge Desk.',
      priority: 'Prioritized ahead of Essential membership requests.',
      additionalPolicy: 'Unused monthly requests do not automatically roll over. Additional requests may be arranged at separately agreed charges.'
    },
    billingDetails: {
      note: 'Proposed launch pricing in INR. Third-party purchases, reservations, and applicable taxes remain separate from the coordination fee.'
    },
    faqs: [
      {
        question: 'How does Classic differ from Essential?',
        answer: 'Classic increases your monthly allowance from 2 to 5 requests, adds personal shopping and gift assistance, and receives priority ahead of Essential requests.'
      },
      {
        question: 'Can I use Classic for both dining and shopping in the same month?',
        answer: 'Yes. Your 5 monthly requests can be distributed across any eligible Classic services.'
      },
      {
        question: 'How does annual billing work?',
        answer: 'Annual billing covers 12 membership months at ₹19,990/year (proposed launch price), saving approximately 16.7% compared with 12 monthly payments.'
      },
      {
        question: 'Are third-party expenses covered?',
        answer: 'No. Third-party product costs, dining bills, and applicable taxes are billed separately by the respective providers or arranged separately.'
      }
    ],
    relatedPlans: ['essential', 'premium', 'prestige'],
    ctaTitle: 'Begin Your EliteAssist Membership Journey.',
    ctaDescription:
      'Enquire about the proposed Classic plan for steady monthly coordination across dining, shopping, and daily life.'
  },
  {
    id: 3,
    slug: 'premium',
    number: '03',
    name: 'Premium',
    badge: 'RECOMMENDED',
    subtitle: 'A balanced concierge experience spanning travel, celebrations, and tailored preferences.',
    positioning: 'A more complete concierge experience for people who value thoughtful support.',
    monthlyPrice: 3999,
    annualPrice: 39990,
    monthlyRequestLimit: 'Up to 10 assistance requests per membership month',
    heroImage: 'assets/images/membership/plan-premium.jpg',
    overview:
      'Premium is our recommended starting point for members seeking full-spectrum lifestyle coordination. Alongside dining, shopping, and appointments, Premium unlocks travel and accommodation planning, event coordination, and personalized preference records.',
    idealFor:
      'Individuals who need a broader range of lifestyle assistance—including travel planning, celebrations, and remembered personal preferences.',
    benefits: [
      'Everything in Classic',
      'Travel and accommodation planning assistance',
      'Event and celebration coordination',
      'Personalized preference records',
      'Enhanced request priority'
    ],
    benefitCategories: [
      {
        category: 'Personal Assistance & Preferences',
        items: [
          'Everything included in the Classic tier',
          'Personalized preference records maintained across your requests'
        ]
      },
      {
        category: 'Travel & Experiences',
        items: [
          'Personalized travel itinerary and accommodation planning assistance',
          'Destination and dining recommendations aligned to your taste'
        ]
      },
      {
        category: 'Lifestyle Coordination',
        items: [
          'Event and celebration venue and vendor coordination',
          'Coordinated gifting, styling, and occasion details'
        ]
      },
      {
        category: 'Priority & Communication',
        items: [
          'Enhanced membership request priority',
          'Cohesive tracking across up to 10 monthly requests'
        ]
      }
    ],
    priorityLevel: 'Enhanced Priority',
    dedicatedCoordinator: 'Senior Concierge Desk',
    allowanceDetails: {
      monthlyAllowance: 'Up to 10 assistance requests per membership month',
      countingRule: 'One request covers one distinct requirement; multi-day travel itineraries or full celebration plans may be scoped as multiple coordinated tasks.',
      coordinatorModel: 'Handled by our Senior Concierge Desk with saved preference records.',
      priority: 'Enhanced request priority across all categories.',
      additionalPolicy: 'Unused monthly requests do not automatically roll over. Additional requests may be arranged at separately agreed charges.'
    },
    billingDetails: {
      note: 'Proposed launch pricing in INR. Travel bookings, event vendor fees, purchases, and applicable taxes are additional.'
    },
    faqs: [
      {
        question: 'Why is Premium marked as the recommended plan?',
        answer: 'Premium introduces travel planning, event coordination, and personalized preference records alongside 10 monthly requests, making it the most versatile starting tier.'
      },
      {
        question: 'What are personalized preference records?',
        answer: 'We note your preferred dining styles, seating preferences, travel pace, and gifting tastes so future requests require less explanation.'
      },
      {
        question: 'Can I combine travel, dining, and events in one month?',
        answer: 'Yes. Your monthly allowance can be allocated across any combination of eligible EliteAssist services.'
      },
      {
        question: 'What is the annual savings on Premium?',
        answer: 'At ₹39,990/year versus ₹3,999/month over 12 months, annual billing saves ₹7,998/year (approximately 16.7%).'
      }
    ],
    relatedPlans: ['classic', 'prestige', 'elite'],
    ctaTitle: 'Begin Your EliteAssist Membership Journey.',
    ctaDescription:
      'Enquire about our recommended Premium plan for thoughtful travel, celebration, and everyday lifestyle coordination.'
  },
  {
    id: 4,
    slug: 'prestige',
    number: '04',
    name: 'Prestige',
    badge: '',
    subtitle: 'Frequent, higher-touch coordination guided by a dedicated membership coordinator.',
    positioning: 'More frequent assistance with greater personal coordination.',
    monthlyPrice: 7999,
    annualPrice: 79990,
    monthlyRequestLimit: 'Up to 20 assistance requests per membership month',
    heroImage: 'assets/images/membership/plan-prestige.jpg',
    overview:
      'Prestige introduces a dedicated membership coordinator and doubles your monthly capacity to 20 requests—supporting more complex travel itineraries, expanded event planning, and ongoing household coordination.',
    idealFor:
      'People with frequent and more involved coordination requirements who value working with a dedicated point of contact.',
    benefits: [
      'Everything in Premium',
      'Dedicated membership coordinator',
      'More complex travel arrangement coordination',
      'Expanded event and household assistance',
      'Higher request priority'
    ],
    benefitCategories: [
      {
        category: 'Personal Assistance & Dedicated Contact',
        items: [
          'Everything included in the Premium tier',
          'Dedicated membership coordinator familiar with your preferences'
        ]
      },
      {
        category: 'Travel & Experiences',
        items: [
          'Multi-stop and family travel arrangement coordination',
          'Coordinated stays, transfers, and curated local dining'
        ]
      },
      {
        category: 'Lifestyle & Household Coordination',
        items: [
          'Expanded event and celebration coordination',
          'Routine household scheduling and home arrangement support'
        ]
      },
      {
        category: 'Priority & Communication',
        items: [
          'Higher request priority ahead of standard and enhanced tiers',
          'Streamlined communication with your dedicated coordinator'
        ]
      }
    ],
    priorityLevel: 'High Priority',
    dedicatedCoordinator: 'Dedicated Membership Coordinator',
    allowanceDetails: {
      monthlyAllowance: 'Up to 20 assistance requests per membership month',
      countingRule: 'Each distinct requirement counts as one request; complex multi-part itineraries or events are scoped transparently upfront.',
      coordinatorModel: 'Assigned Dedicated Membership Coordinator.',
      priority: 'High priority queue.',
      additionalPolicy: 'Unused monthly requests do not automatically roll over. Additional requests may be arranged at separately agreed charges.'
    },
    billingDetails: {
      note: 'Proposed launch pricing in INR. Third-party bookings, household service charges, and applicable taxes are additional.'
    },
    faqs: [
      {
        question: 'What does a dedicated membership coordinator provide?',
        answer: 'You work consistently with a designated coordinator who maintains continuity across your travel, household, and lifestyle requests.'
      },
      {
        question: 'Does Prestige include household assistance?',
        answer: 'Yes. Prestige expands support to include home maintenance scheduling and routine household coordination.'
      },
      {
        question: 'What happens when I reach 20 requests in a month?',
        answer: 'Additional requests beyond your monthly allowance may be arranged at separately agreed charges subject to membership terms.'
      },
      {
        question: 'Are third-party costs included in the Prestige fee?',
        answer: 'No. All third-party purchases, bookings, and applicable taxes are separate from the membership coordination fee.'
      }
    ],
    relatedPlans: ['premium', 'elite', 'signature'],
    ctaTitle: 'Begin Your EliteAssist Membership Journey.',
    ctaDescription:
      'Enquire about the proposed Prestige plan for dedicated coordination across travel, home, and personal occasions.'
  },
  {
    id: 5,
    slug: 'elite',
    number: '05',
    name: 'Elite',
    badge: '',
    subtitle: 'Extensive lifestyle coordination with proactive planning and priority attention.',
    positioning: 'Extensive lifestyle coordination with a more personalized approach.',
    monthlyPrice: 14999,
    annualPrice: 149990,
    monthlyRequestLimit: 'Up to 40 assistance requests per membership month',
    heroImage: 'assets/images/membership/plan-elite.jpg',
    overview:
      'Elite is crafted for busy individuals and households managing active calendars across travel, entertaining, and residence upkeep. With up to 40 monthly requests, a priority assistance channel, and proactive planning discussions, every season stays effortlessly organized.',
    idealFor:
      'Individuals seeking extensive personal lifestyle support, proactive seasonal planning, and a priority assistance channel.',
    benefits: [
      'Everything in Prestige',
      'Personalized lifestyle coordination',
      'Priority assistance channel',
      'Extensive household and personal arrangement coordination',
      'More proactive planning discussions'
    ],
    benefitCategories: [
      {
        category: 'Personal Assistance & Planning',
        items: [
          'Everything included in the Prestige tier',
          'Proactive seasonal and monthly planning discussions'
        ]
      },
      {
        category: 'Lifestyle & Household Coordination',
        items: [
          'Extensive household and personal arrangement coordination',
          'Coordinated gifting, wardrobe planning, and private entertaining'
        ]
      },
      {
        category: 'Travel & Experiences',
        items: [
          'Comprehensive multi-destination itinerary coordination',
          'Coordinated stays, dining, and cultural recommendations'
        ]
      },
      {
        category: 'Priority & Communication',
        items: [
          'Priority assistance channel',
          'Up to 40 assistance requests per membership month'
        ]
      }
    ],
    priorityLevel: 'Priority Channel',
    dedicatedCoordinator: 'Dedicated Membership Coordinator',
    allowanceDetails: {
      monthlyAllowance: 'Up to 40 assistance requests per membership month',
      countingRule: 'One request corresponds to one distinct requirement; large multi-vendor projects are scoped clearly before execution.',
      coordinatorModel: 'Dedicated Membership Coordinator with proactive planning check-ins.',
      priority: 'Priority assistance channel.',
      additionalPolicy: 'Unused monthly requests do not automatically roll over. Additional requests may be arranged at separately agreed charges.'
    },
    billingDetails: {
      note: 'Proposed launch pricing in INR. Third-party expenses and applicable taxes are billed separately.'
    },
    faqs: [
      {
        question: 'What does proactive planning include in the Elite plan?',
        answer: 'Your coordinator schedules periodic planning check-ins to anticipate upcoming travel, seasonal home needs, and milestone dates ahead of time.'
      },
      {
        question: 'How many requests are included in Elite?',
        answer: 'Elite includes up to 40 assistance requests per membership month under the proposed launch configuration.'
      },
      {
        question: 'How much is saved with Elite annual billing?',
        answer: 'Annual billing is ₹1,49,990/year compared with ₹14,999/month over 12 months—saving ₹29,998/year (approximately 16.7%).'
      },
      {
        question: 'Are cancellation and upgrade rules finalized?',
        answer: 'Plan modification, renewal, and cancellation policies are governed by the official membership terms approved prior to launch.'
      }
    ],
    relatedPlans: ['prestige', 'signature', 'premium'],
    ctaTitle: 'Begin Your EliteAssist Membership Journey.',
    ctaDescription:
      'Enquire about the proposed Elite plan for extensive, proactive lifestyle management.'
  },
  {
    id: 6,
    slug: 'signature',
    number: '06',
    name: 'Signature',
    badge: 'SIGNATURE',
    subtitle: 'Our highest-touch, bespoke membership for complex personal lifestyle coordination.',
    positioning: 'The most personalized level of EliteAssist membership.',
    monthlyPrice: 29999,
    annualPrice: 299990,
    monthlyRequestLimit: 'Up to 80 assistance requests per membership month',
    heroImage: 'assets/images/membership/plan-signature.jpg',
    overview:
      'Signature represents the pinnacle of EliteAssist membership. Designed for members with multifaceted personal, travel, household, and entertaining calendars, Signature pairs an allowance of up to 80 monthly requests with a dedicated concierge contact, highest request priority, and personalized lifestyle planning.',
    idealFor:
      'Members looking for the most personalized coordination available under the proposed plan, with extended support for complex personal arrangements.',
    benefits: [
      'Everything in Elite',
      'Dedicated concierge contact',
      'Highest membership request priority',
      'Personalized lifestyle planning',
      'Extended coordination for complex personal arrangements'
    ],
    benefitCategories: [
      {
        category: 'Membership-Specific Privileges',
        items: [
          'Everything included in the Elite tier',
          'Dedicated concierge contact with highest membership priority'
        ]
      },
      {
        category: 'Personalized Lifestyle Planning',
        items: [
          'Bespoke year-round lifestyle and seasonal calendar planning',
          'Extended coordination for complex, multi-part personal arrangements'
        ]
      },
      {
        category: 'Travel, Events & Household',
        items: [
          'Comprehensive travel, accommodation, and private gathering coordination',
          'Ongoing household, styling, gifting, and dining management'
        ]
      },
      {
        category: 'Allowance & Priority',
        items: [
          'Up to 80 assistance requests per membership month',
          'Highest priority handling across all EliteAssist services'
        ]
      }
    ],
    priorityLevel: 'Highest Priority',
    dedicatedCoordinator: 'Dedicated Concierge Contact',
    allowanceDetails: {
      monthlyAllowance: 'Up to 80 assistance requests per membership month',
      countingRule: 'Each distinct request counts toward your monthly allowance; complex multi-stage arrangements are scoped transparently with your dedicated contact.',
      coordinatorModel: 'Dedicated Concierge Contact with personalized lifestyle planning.',
      priority: 'Highest membership request priority.',
      additionalPolicy: 'Unused monthly requests do not automatically roll over. Additional requests beyond 80/month may be arranged at separately agreed charges.'
    },
    billingDetails: {
      note: 'Proposed launch pricing in INR. Third-party bookings, purchases, vendor fees, and applicable taxes are additional.'
    },
    faqs: [
      {
        question: 'What makes Signature different from Elite?',
        answer: 'Signature doubles the monthly allowance to 80 requests, provides a dedicated concierge contact, highest request priority, and extended coordination for complex arrangements.'
      },
      {
        question: 'Does Signature guarantee sold-out reservations or unlimited third-party services?',
        answer: 'No. All requests remain subject to third-party availability, feasibility, and membership terms, and third-party costs are separate.'
      },
      {
        question: 'How does Signature annual billing work?',
        answer: 'Annual billing is ₹2,99,990/year versus ₹29,999/month over 12 months—a proposed annual saving of ₹59,998/year (approximately 16.7%).'
      },
      {
        question: 'How do I enquire about Signature membership?',
        answer: 'Use the Enquire About This Membership button to submit your preferences and contact details; our team will follow up through the agreed onboarding process.'
      }
    ],
    relatedPlans: ['elite', 'prestige', 'premium'],
    ctaTitle: 'Begin Your EliteAssist Membership Journey.',
    ctaDescription:
      'Enquire about our proposed Signature tier for the most personalized level of EliteAssist coordination.'
  }
];

window.ELITEASSIST_MEMBERSHIP_COMPARISON = [
  { label: 'Monthly Request Allowance', values: ['Up to 2', 'Up to 5', 'Up to 10', 'Up to 20', 'Up to 40', 'Up to 80'] },
  { label: 'Standard Request Coordination', values: ['Included', 'Included', 'Included', 'Included', 'Included', 'Included'] },
  { label: 'Dining & Reservation Assistance', values: ['Basic', 'Included', 'Enhanced', 'Enhanced', 'Priority', 'Priority'] },
  { label: 'Shopping & Gift Coordination', values: ['—', 'Included', 'Included', 'Enhanced', 'Priority', 'Bespoke'] },
  { label: 'Travel Planning Assistance', values: ['—', '—', 'Included', 'Complex', 'Comprehensive', 'Comprehensive'] },
  { label: 'Event Coordination', values: ['—', '—', 'Included', 'Expanded', 'Expanded', 'Extended'] },
  { label: 'Household Assistance', values: ['—', '—', '—', 'Expanded', 'Extensive', 'Extensive'] },
  { label: 'Dedicated Membership Coordinator', values: ['Desk', 'Desk', 'Senior Desk', 'Dedicated', 'Dedicated', 'Dedicated Contact'] },
  { label: 'Priority Level', values: ['Standard', 'Above Essential', 'Enhanced', 'High', 'Priority Channel', 'Highest'] },
  { label: 'Personalized Lifestyle Planning', values: ['—', '—', 'Preference Notes', 'Preference Notes', 'Proactive', 'Full Bespoke'] }
];

window.formatEliteAssistINR = function (amount) {
  return '₹' + Number(amount).toLocaleString('en-IN');
};
