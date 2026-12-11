/**
 * EliteAssist – Centralized Lifestyle Services Data
 * Supplies structured content for both services.html and service-details.html.
 */
window.ELITEASSIST_SERVICES = [
  {
    id: 1,
    slug: 'travel-accommodation',
    number: '01',
    title: 'Travel & Accommodation',
    subtitle: 'Bespoke journeys and carefully considered stays, arranged around your pace.',
    shortDescription:
      'Discover thoughtfully planned journeys, carefully selected stays and personalized travel arrangements designed around your preferences.',
    heroDescription:
      'From multi-stop itineraries and serene retreats to special travel requests, every detail of your journey is coordinated around how you prefer to travel.',
    heroImage: 'assets/images/services/travel-accommodation.jpg',
    overviewImage: 'assets/images/services/services-intro.jpg',
    experienceImage: 'assets/images/experiences/exp-4.jpg',
    overview:
      'Planning a meaningful trip often requires hours of comparing locations, coordinating schedules, and organizing transitions. EliteAssist simplifies the entire process by shaping your itinerary around your personal rhythm—whether you prefer unhurried coastal stays, cultural city explorations, or quiet countryside escapes.',
    whyItMatters:
      'Rather than offering generic travel packages, we listen to what makes a journey restorative for you: preferred room orientations, pace of daily activities, and seamless connections between destinations.',
    offerings: [
      {
        title: 'Personalized Travel Planning',
        description:
          'Tailored route planning built around your travel dates, preferred pace, and seasonal interests.',
        icon: 'bi-compass'
      },
      {
        title: 'Hotel & Luxury Accommodation Arrangements',
        description:
          'Assistance identifying and coordinating boutique hotels, private villas, or serene suites suited to your stay.',
        icon: 'bi-building'
      },
      {
        title: 'Itinerary Coordination',
        description:
          'Clear day-by-day scheduling covering arrivals, transfers, cultural visits, and leisure time.',
        icon: 'bi-map'
      },
      {
        title: 'Special Travel Requests',
        description:
          'Thoughtful coordination for celebration trips, family travel needs, or quiet sanctuary preferences.',
        icon: 'bi-luggage'
      },
      {
        title: 'Destination & Experience Recommendations',
        description:
          'Curated suggestions for local galleries, scenic routes, and notable neighborhood spots.',
        icon: 'bi-geo-alt'
      }
    ],
    benefits: [
      {
        title: 'More Organized Journeys',
        description: 'Travel plans brought together in a clear, cohesive structure before departure.'
      },
      {
        title: 'Considered Accommodation Choices',
        description: 'Stay options selected to match your aesthetic, comfort, and location preferences.'
      },
      {
        title: 'Unhurried Transitions',
        description: 'Schedules paced thoughtfully so travel feels restorative rather than rushed.'
      }
    ],
    experienceDescription:
      'Imagine arriving at your destination with your route, stay preferences, and daily highlights already organized in one clear plan—leaving you free to simply step in and enjoy the atmosphere.',
    process: [
      {
        step: '01',
        title: 'Share Your Destination Ideas',
        description: 'Tell us where you are considering travelling, your dates, and the atmosphere you enjoy.'
      },
      {
        step: '02',
        title: 'Refine Stay & Pace Preferences',
        description: 'We align on accommodation styles, room preferences, and how full or relaxed each day should feel.'
      },
      {
        step: '03',
        title: 'Coordinate Your Itinerary',
        description: 'Your travel arrangements, transfers, and local recommendations are organized into a cohesive plan.'
      },
      {
        step: '04',
        title: 'Travel With Ease',
        description: 'Receive a clear itinerary ahead of departure with ongoing support for adjustments along the way.'
      }
    ],
    faqs: [
      {
        question: 'What information should I share when requesting travel assistance?',
        answer:
          'Share your preferred destinations or travel mood, approximate dates, number of travellers, and any accommodation or pace preferences.'
      },
      {
        question: 'Can you help coordinate multi-city or family itineraries?',
        answer:
          'Yes. We can organize multi-stop routes and coordinate arrangements suited to solo travellers, couples, or families.'
      },
      {
        question: 'How far in advance should I submit a travel request?',
        answer:
          'Sharing your plans as early as possible allows broader accommodation and itinerary options, though we also assist with shorter-notice requests.'
      },
      {
        question: 'Can travel planning be combined with dining or event arrangements?',
        answer:
          'Yes. Many clients pair Travel & Accommodation with Dining & Reservations or Events & Celebrations for a complete trip plan.'
      }
    ],
    relatedServices: ['dining-reservations', 'events-celebrations', 'personal-shopping-styling'],
    ctaTitle: "Let's Arrange Something Exceptional.",
    ctaDescription:
      'Share your upcoming destination or travel vision, and let EliteAssist coordinate a journey tailored to your pace.'
  },
  {
    id: 2,
    slug: 'personal-shopping-styling',
    number: '02',
    title: 'Personal Shopping & Styling',
    subtitle: 'Considered wardrobe, gifting, and lifestyle selections curated around your taste.',
    shortDescription:
      'Enjoy a more considered shopping experience with assistance in discovering, selecting and coordinating items that reflect your preferences.',
    heroDescription:
      'Whether preparing for a milestone occasion, refreshing seasonal wardrobe pieces, or sourcing a thoughtful gift, we bring focus and clarity to every selection.',
    heroImage: 'assets/images/services/personal-shopping.jpg',
    overviewImage: 'assets/images/about/brand-story.jpg',
    experienceImage: 'assets/images/services/personal-shopping.jpg',
    overview:
      'Finding pieces that genuinely suit your personal aesthetic—or discovering the right gift for someone who appreciates quality—takes time and discernment. EliteAssist helps streamline the search by curating focused options aligned with your style, occasion, and preferences.',
    whyItMatters:
      'Instead of navigating endless options alone, you receive thoughtful, edited recommendations that respect your taste and simplify decision-making.',
    offerings: [
      {
        title: 'Personal Shopping Assistance',
        description:
          'Targeted sourcing for wardrobe essentials, accessories, and refined lifestyle items.',
        icon: 'bi-bag'
      },
      {
        title: 'Wardrobe & Outfit Coordination',
        description:
          'Cohesive outfit planning for seasonal transitions, travel capsules, or formal engagements.',
        icon: 'bi-stars'
      },
      {
        title: 'Gift Discovery & Sourcing',
        description:
          'Thoughtful gift ideas and sourcing for anniversaries, milestones, and host appreciation.',
        icon: 'bi-gift'
      },
      {
        title: 'Special Occasion Styling',
        description:
          'Attire and accessory coordination tailored to dress codes, venues, and personal comfort.',
        icon: 'bi-gem'
      },
      {
        title: 'Shopping Itinerary Coordination',
        description:
          'Organized boutique visits and appointment scheduling when you prefer to browse in person.',
        icon: 'bi-calendar2-check'
      }
    ],
    benefits: [
      {
        title: 'More Focused Shopping',
        description: 'Spend less time searching and more time reviewing curated, relevant options.'
      },
      {
        title: 'Personalized Selections',
        description: 'Every recommendation reflects your preferred silhouettes, palette, and occasions.'
      },
      {
        title: 'Thoughtful Gifting',
        description: 'Meaningful gift ideas coordinated cleanly for important personal dates.'
      }
    ],
    experienceDescription:
      'Picture preparing for an upcoming celebration or seasonal trip with a curated shortlist of pieces and coordinated outfits ready for your review—calm, personal, and unhurried.',
    process: [
      {
        step: '01',
        title: 'Define the Occasion & Taste',
        description: 'Share what you are looking for, preferred styles, sizing notes, or gifting context.'
      },
      {
        step: '02',
        title: 'Curate Focused Options',
        description: 'We research and assemble a considered selection tailored to your criteria.'
      },
      {
        step: '03',
        title: 'Coordinate Appointments or Orders',
        description: 'Review your shortlist and let us organize boutique visits or item coordination.'
      },
      {
        step: '04',
        title: 'Effortless Finishing Touches',
        description: 'Finalize outfits, wrapping, or delivery details with calm precision.'
      }
    ],
    faqs: [
      {
        question: 'What details help most when requesting personal shopping assistance?',
        answer:
          'Sharing the occasion, preferred colors or designers, sizing preferences, and any timeline helps us curate relevant selections.'
      },
      {
        question: 'Can you assist solely with gift sourcing?',
        answer:
          'Yes. Many clients request assistance exclusively for milestone gifts, seasonal gifting, or host presents.'
      },
      {
        question: 'Do I need to attend in-person shopping appointments?',
        answer:
          'Not at all. We can coordinate curated remote shortlists or arrange in-person boutique schedules based on your preference.'
      },
      {
        question: 'Can styling be coordinated alongside an upcoming trip?',
        answer:
          'Yes. We often align wardrobe planning with Travel & Accommodation itineraries so your packing is effortless.'
      }
    ],
    relatedServices: ['events-celebrations', 'travel-accommodation', 'everyday-personal-assistance'],
    ctaTitle: "Let's Arrange Something Exceptional.",
    ctaDescription:
      'Tell us about the occasion, wardrobe need, or gift you have in mind, and we will curate a considered selection.'
  },
  {
    id: 3,
    slug: 'dining-reservations',
    number: '03',
    title: 'Dining & Reservations',
    subtitle: 'Memorable tables, private dining rooms, and culinary discoveries arranged with care.',
    shortDescription:
      'Make dining occasions more memorable with carefully considered restaurant recommendations and personalized reservation coordination.',
    heroDescription:
      'From intimate neighborhood tables to private dining celebrations, we help match each occasion with the right setting, cuisine, and atmosphere.',
    heroImage: 'assets/images/services/dining-reservations.jpg',
    overviewImage: 'assets/images/services/dining-feature.jpg',
    experienceImage: 'assets/images/experiences/exp-2.jpg',
    overview:
      'A great meal is defined as much by its setting and pacing as by its menu. EliteAssist helps you discover restaurants that fit the exact mood of your evening and handles the reservation coordination so your plans come together smoothly.',
    whyItMatters:
      'Whether hosting visiting guests, celebrating a personal milestone, or seeking a quiet corner table, thoughtful venue selection turns an ordinary dinner into a lasting memory.',
    offerings: [
      {
        title: 'Restaurant Recommendations',
        description:
          'Curated dining suggestions matched to cuisine preferences, ambiance, and neighborhood.',
        icon: 'bi-cup-hot'
      },
      {
        title: 'Dining Reservations',
        description:
          'Coordinated table requests with dietary notes and seating preferences communicated clearly.',
        icon: 'bi-calendar-event'
      },
      {
        title: 'Special Occasion Dining Arrangements',
        description:
          'Thoughtful touches for anniversaries, birthdays, or celebratory dinners.',
        icon: 'bi-heart'
      },
      {
        title: 'Private Dining Coordination',
        description:
          'Assistance identifying and organizing private dining rooms for intimate gatherings.',
        icon: 'bi-door-open'
      },
      {
        title: 'Culinary Experience Discovery',
        description:
          'Suggestions for tasting menus, wine pairings, and notable seasonal culinary experiences.',
        icon: 'bi-stars'
      }
    ],
    benefits: [
      {
        title: 'Easier Reservation Coordination',
        description: 'Eliminate the back-and-forth of researching venues and managing table requests.'
      },
      {
        title: 'Memorable Dining Arrangements',
        description: 'Settings chosen thoughtfully for acoustics, service, and occasion tone.'
      },
      {
        title: 'Dietary & Guest Care',
        description: 'Important preferences and occasion notes communicated clearly in advance.'
      }
    ],
    experienceDescription:
      'Step into an inviting dining room where the table setting, menu preferences, and occasion details have already been thoughtfully coordinated—allowing you to focus completely on your guests.',
    process: [
      {
        step: '01',
        title: 'Share the Occasion & Mood',
        description: 'Let us know the date, party size, preferred cuisine, and atmosphere you are seeking.'
      },
      {
        step: '02',
        title: 'Review Curated Venues',
        description: 'Receive tailored restaurant options aligned with your preferences and location.'
      },
      {
        step: '03',
        title: 'Coordinate Reservation Details',
        description: 'We organize the reservation request along with any dietary or seating notes.'
      },
      {
        step: '04',
        title: 'Arrive & Enjoy',
        description: 'Everything is confirmed cleanly so you can simply arrive and enjoy the evening.'
      }
    ],
    faqs: [
      {
        question: 'What information should I provide for a dining request?',
        answer:
          'Share your preferred date, time window, number of guests, neighborhood or city, cuisine interests, and any dietary requirements.'
      },
      {
        question: 'Can you help arrange private dining for a small group?',
        answer:
          'Yes. We can research private dining spaces and help coordinate room and menu inquiries.'
      },
      {
        question: 'Can special occasion notes be included with the reservation?',
        answer:
          'Yes. We communicate celebration notes, seating preferences, and guest considerations during coordination.'
      },
      {
        question: 'Can dining arrangements be paired with event or travel plans?',
        answer:
          'Yes. Dining & Reservations integrates naturally with both Travel & Accommodation and Events & Celebrations.'
      }
    ],
    relatedServices: ['events-celebrations', 'travel-accommodation', 'home-lifestyle-management'],
    ctaTitle: "Let's Arrange Something Exceptional.",
    ctaDescription:
      'Tell us about the evening or gathering you have in mind, and let EliteAssist coordinate the ideal dining setting.'
  },
  {
    id: 4,
    slug: 'events-celebrations',
    number: '04',
    title: 'Events & Celebrations',
    subtitle: 'Meaningful gatherings thoughtfully planned from concept to final detail.',
    shortDescription:
      'Bring meaningful occasions together with thoughtful planning, creative details and coordinated arrangements.',
    heroDescription:
      'Whether hosting an intimate milestone dinner or a private family celebration, we help coordinate every element so you can be fully present with your guests.',
    heroImage: 'assets/images/services/events-celebrations.jpg',
    overviewImage: 'assets/images/experiences/exp-2.jpg',
    experienceImage: 'assets/images/services/events-celebrations.jpg',
    overview:
      'Hosting a memorable gathering involves dozens of moving parts—from selecting an inviting venue to aligning floral styling, catering, and guest flow. EliteAssist brings calm structure and creative attention to every stage of your celebration.',
    whyItMatters:
      'When logistics and vendor details are thoughtfully coordinated behind the scenes, you can step into your own event relaxed and able to enjoy the people who matter most.',
    offerings: [
      {
        title: 'Birthday Celebrations',
        description:
          'Thoughtful planning for milestone dinners, private soirées, and intimate family gatherings.',
        icon: 'bi-balloon'
      },
      {
        title: 'Private Gatherings',
        description:
          'Cohesive organization for seasonal soirées, home entertaining, and hosted evenings.',
        icon: 'bi-people'
      },
      {
        title: 'Anniversary Arrangements',
        description:
          'Tailored romantic settings, private dining, and memorable celebration touches.',
        icon: 'bi-gem'
      },
      {
        title: 'Event Venue Coordination',
        description:
          'Researching and coordinating private rooms, garden pavilions, or boutique event spaces.',
        icon: 'bi-house-heart'
      },
      {
        title: 'Decoration & Vendor Coordination',
        description:
          'Aligning floral arrangements, table styling, and supporting event details into one aesthetic.',
        icon: 'bi-flower1'
      }
    ],
    benefits: [
      {
        title: 'Organized Occasions',
        description: 'Every timeline, venue detail, and guest consideration mapped out clearly.'
      },
      {
        title: 'Cohesive Aesthetic',
        description: 'Decor, table settings, and atmosphere aligned thoughtfully to your vision.'
      },
      {
        title: 'Calm Hosting Experience',
        description: 'Enjoy your celebration without managing every logistical detail yourself.'
      }
    ],
    experienceDescription:
      'Walk into a candlelit room or garden terrace where the floral styling, table setting, and guest flow feel effortless—allowing you to celebrate fully in the moment.',
    process: [
      {
        step: '01',
        title: 'Share Your Vision',
        description: 'Discuss the occasion, guest count, preferred date, and atmosphere you envision.'
      },
      {
        step: '02',
        title: 'Shape the Concept & Venue',
        description: 'We propose venue options and creative styling directions suited to your gathering.'
      },
      {
        step: '03',
        title: 'Coordinate Vendors & Details',
        description: 'Align catering, decor, timing, and guest arrangements into a clear plan.'
      },
      {
        step: '04',
        title: 'Celebrate Effortlessly',
        description: 'Step into a thoughtfully prepared occasion ready for you and your guests.'
      }
    ],
    faqs: [
      {
        question: 'What types of occasions can EliteAssist help coordinate?',
        answer:
          'We assist with intimate birthdays, anniversaries, private dinners, family milestones, and small hosted gatherings.'
      },
      {
        question: 'Can events be arranged at a private residence as well as a venue?',
        answer:
          'Yes. We can coordinate arrangements for both private homes and external hospitality venues.'
      },
      {
        question: 'How early should I reach out before a celebration?',
        answer:
          'Reaching out several weeks or months ahead provides the widest venue and styling flexibility, though we also assist with closer dates.'
      },
      {
        question: 'Can you coordinate styling or gifting alongside the event?',
        answer:
          'Yes. Many clients pair Events & Celebrations with Personal Shopping & Styling or Dining & Reservations.'
      }
    ],
    relatedServices: ['dining-reservations', 'personal-shopping-styling', 'home-lifestyle-management'],
    ctaTitle: "Let's Arrange Something Exceptional.",
    ctaDescription:
      'Share the milestone or gathering you are planning, and let EliteAssist bring every detail together with care.'
  },
  {
    id: 5,
    slug: 'home-lifestyle-management',
    number: '05',
    title: 'Home & Lifestyle Management',
    subtitle: 'Thoughtful household coordination that keeps your residence running smoothly.',
    shortDescription:
      'Keep everyday living organized through coordinated household arrangements and thoughtful lifestyle support.',
    heroDescription:
      'From routine maintenance scheduling to seasonal home preparation and interior arrangement coordination, we help keep your living space calm and well-organized.',
    heroImage: 'assets/images/services/home-lifestyle.jpg',
    overviewImage: 'assets/images/experiences/exp-1.jpg',
    experienceImage: 'assets/images/services/home-lifestyle.jpg',
    overview:
      'Maintaining a serene, well-run home requires continuous small decisions—scheduling trades, organizing seasonal upkeep, and coordinating household routines. EliteAssist acts as a steady point of coordination so your residence remains effortless to enjoy.',
    whyItMatters:
      'A well-managed home creates quiet peace of mind. Delegating routine coordination frees your weekends and evenings for rest, family, and personal pursuits.',
    offerings: [
      {
        title: 'Household Service Coordination',
        description:
          'Organizing recurring domestic, garden, or property-care schedules around your routine.',
        icon: 'bi-house-check'
      },
      {
        title: 'Home Maintenance Scheduling',
        description:
          'Coordinating repair visits, seasonal inspections, and upkeep appointments cleanly.',
        icon: 'bi-tools'
      },
      {
        title: 'Home Organization Assistance',
        description:
          'Support planning decluttering, wardrobe transitions, and storage organization.',
        icon: 'bi-grid'
      },
      {
        title: 'Interior & Lifestyle Arrangement Coordination',
        description:
          'Assisting with seasonal floral refreshes, furnishings delivery scheduling, and room readiness.',
        icon: 'bi-lamp'
      },
      {
        title: 'Routine Household Task Coordination',
        description:
          'Managing ongoing domestic reminders, deliveries, and day-to-day home logistics.',
        icon: 'bi-clipboard-check'
      }
    ],
    benefits: [
      {
        title: 'Better-Organized Household Arrangements',
        description: 'Keep maintenance, deliveries, and domestic schedules aligned without clutter.'
      },
      {
        title: 'Calm Seasonal Transitions',
        description: 'Prepare your home smoothly for holidays, guests, or travel departures.'
      },
      {
        title: 'More Personal Time',
        description: 'Reclaim hours spent coordinating routine home appointments.'
      }
    ],
    experienceDescription:
      'Return home to a space where seasonal upkeep, deliveries, and household details are quietly organized—leaving your residence feeling calm, welcoming, and ready.',
    process: [
      {
        step: '01',
        title: 'Outline Your Home Priorities',
        description: 'Share the household tasks, schedules, or seasonal projects you would like coordinated.'
      },
      {
        step: '02',
        title: 'Establish Preferences & Timing',
        description: 'We note preferred service windows, access instructions, and household standards.'
      },
      {
        step: '03',
        title: 'Coordinate Schedules & Tasks',
        description: 'Appointments, deliveries, and routine arrangements are organized clearly.'
      },
      {
        step: '04',
        title: 'Enjoy a Well-Ordered Home',
        description: 'Stay informed with clear updates while your home routines run smoothly.'
      }
    ],
    faqs: [
      {
        question: 'What household tasks can EliteAssist help coordinate?',
        answer:
          'We help coordinate maintenance appointments, domestic service schedules, home organization, delivery timing, and seasonal home readiness.'
      },
      {
        question: 'Can you assist before or after I travel?',
        answer:
          'Yes. Many clients combine Home & Lifestyle Management with Travel & Accommodation for pre-departure and return readiness.'
      },
      {
        question: 'Do I remain in control of which providers visit my home?',
        answer:
          'Always. Arrangements are coordinated around your preferred providers, timings, and household guidelines.'
      },
      {
        question: 'Is ongoing support available for recurring routines?',
        answer:
          'Yes. Support can be requested for one-off projects or recurring seasonal and monthly coordination.'
      }
    ],
    relatedServices: ['everyday-personal-assistance', 'events-celebrations', 'travel-accommodation'],
    ctaTitle: "Let's Arrange Something Exceptional.",
    ctaDescription:
      'Share your household priorities and let EliteAssist bring calm organization to your everyday living space.'
  },
  {
    id: 6,
    slug: 'everyday-personal-assistance',
    number: '06',
    title: 'Everyday Personal Assistance',
    subtitle: 'Dependable daily support for appointments, errands, and personal priorities.',
    shortDescription:
      'Make everyday responsibilities easier with personalized assistance for appointments, errands, scheduling and individual requests.',
    heroDescription:
      'From organizing busy weekly calendars to coordinating personal errands and bespoke requests, we help bring calm structure to your day-to-day routine.',
    heroImage: 'assets/images/services/everyday-assistance.jpg',
    overviewImage: 'assets/images/about/about-concierge.jpg',
    experienceImage: 'assets/images/services/everyday-assistance.jpg',
    overview:
      'Even the most fulfilling weeks can become crowded with small administrative tasks, appointment scheduling, and errands. EliteAssist provides attentive personal assistance tailored to your daily rhythm so nothing important slips through the cracks.',
    whyItMatters:
      'Delegating routine coordination protects your focus for career, family, and personal wellbeing—turning fragmented to-do lists into an orderly week.',
    offerings: [
      {
        title: 'Appointment Scheduling',
        description:
          'Coordinating wellness, personal care, and day-to-day calendar appointments around your availability.',
        icon: 'bi-calendar3'
      },
      {
        title: 'Personal Errand Coordination',
        description:
          'Organizing pickups, drop-offs, and everyday practical tasks with clear follow-through.',
        icon: 'bi-check2-circle'
      },
      {
        title: 'Daily Task Organization',
        description:
          'Structuring personal reminders, follow-ups, and weekly priorities into a clear flow.',
        icon: 'bi-list-check'
      },
      {
        title: 'Special Request Assistance',
        description:
          'Researching unique personal requests and coordinating thoughtful solutions.',
        icon: 'bi-sparkles'
      },
      {
        title: 'General Lifestyle Coordination',
        description:
          'Flexible day-to-day support that adapts as your weekly commitments evolve.',
        icon: 'bi-clock'
      }
    ],
    benefits: [
      {
        title: 'Less Time on Routine Tasks',
        description: 'Spend less energy juggling small errands and administrative follow-ups.'
      },
      {
        title: 'Clearer Weekly Rhythm',
        description: 'Keep appointments and personal commitments organized in one steady flow.'
      },
      {
        title: 'Flexible Personal Support',
        description: 'Assistance that scales naturally to busy weeks or changing priorities.'
      }
    ],
    experienceDescription:
      'Begin your week with your appointments aligned, errands coordinated, and personal priorities clearly organized—giving you breathing room for what matters most.',
    process: [
      {
        step: '01',
        title: 'Share Your Weekly Priorities',
        description: 'Send over the appointments, errands, or tasks you would like handled.'
      },
      {
        step: '02',
        title: 'Confirm Timing & Preferences',
        description: 'We clarify preferred time windows, locations, and any specific instructions.'
      },
      {
        step: '03',
        title: 'Coordinate & Follow Through',
        description: 'Each item is scheduled and organized cleanly with clear communication.'
      },
      {
        step: '04',
        title: 'Enjoy a Calmer Day',
        description: 'Move through your week knowing the everyday details are taken care of.'
      }
    ],
    faqs: [
      {
        question: 'What kinds of everyday tasks can I request help with?',
        answer:
          'You can request assistance with appointment scheduling, personal errands, research for special items, and general weekly organization.'
      },
      {
        question: 'Can I submit multiple small requests at once?',
        answer:
          'Yes. You can group several errands or scheduling items together into a single request.'
      },
      {
        question: 'How should I share my preferences for scheduling?',
        answer:
          'Simply note your preferred days, time windows, and any locations you favor when submitting your request.'
      },
      {
        question: 'Can Everyday Personal Assistance be combined with other services?',
        answer:
          'Yes. It pairs seamlessly with Home & Lifestyle Management, Dining & Reservations, and Personal Shopping & Styling.'
      }
    ],
    relatedServices: ['home-lifestyle-management', 'personal-shopping-styling', 'dining-reservations'],
    ctaTitle: "Let's Arrange Something Exceptional.",
    ctaDescription:
      'Share the everyday tasks or appointments on your list, and let EliteAssist bring effortless order to your week.'
  }
];
