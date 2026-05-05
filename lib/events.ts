export interface Event {
  id: string
  title: string
  date: string
  location: string
  description: string
  longDescription: string
  category: string
  gallery: string[]
  featured: boolean
}

export const events: Event[] = [
  {
    id: "world-environment-day-2024",
    title: "World Environment Day 2024",
    date: "2024-06-05",
    location: "Douala, Cameroon",
    description: "Led a groundbreaking environmental awareness campaign focusing on biodiversity conservation and sustainable practices in urban areas.",
    longDescription: `The World Environment Day 2024 celebration was a milestone event that brought together environmental enthusiasts, policymakers, and community leaders from across the region. As the lead coordinator, Miss Chesah Afubai Bei orchestrated a comprehensive program that included:

**Key Highlights:**
- Interactive workshops on sustainable living practices
- Tree planting ceremony with over 500 native species
- Youth engagement programs and environmental education sessions
- Partnership announcements with local government bodies
- Launch of the "Green Communities" initiative

The event successfully raised awareness about pressing environmental issues while fostering a sense of community responsibility towards nature conservation. Over 2,000 participants attended, making it one of the largest environmental gatherings in the region.`,
    category: "Conference",
    gallery: [
      "/images/event01.jpeg",
      "/images/earth01.jpeg",
      "/images/plant01.jpeg",
      "/images/plant02.jpeg",
      "/images/plant03.jpeg",
      "/images/event01.jpeg"
    ],
    featured: true
  },
  {
    id: "coastal-cleanup-initiative",
    title: "Coastal Cleanup Initiative",
    date: "2024-03-22",
    location: "Limbe Beach, Cameroon",
    description: "Organized a massive coastal cleanup drive that removed over 2 tons of plastic waste from the beaches, involving 300+ volunteers.",
    longDescription: `The Coastal Cleanup Initiative represented a significant step forward in marine conservation efforts along the Cameroonian coastline. This event marked a collaborative effort between environmental organizations, local businesses, and dedicated volunteers.

**Impact Metrics:**
- 2.3 tons of plastic waste collected
- 500 meters of coastline restored
- 300+ volunteers mobilized
- 15 local businesses engaged as sponsors
- Educational materials distributed to 1,000+ community members

The initiative also included a comprehensive waste sorting and recycling component, ensuring that collected materials were properly processed. Marine biologists conducted on-site assessments of local ecosystems, providing valuable data for future conservation efforts.`,
    category: "Cleanup Campaign",
    gallery: [
      "/images/bearch/b0.jpeg",
      "/images/bearch/b1.jpeg",
      "/images/bearch/b2.jpeg",
      "/images/bearch/b3.jpeg",
      "/images/event05.jpeg",
      "/images/event06.jpeg"
    ],
    featured: true
  },
  {
    id: "sustainable-agriculture-summit",
    title: "Sustainable Agriculture Summit",
    date: "2024-01-15",
    location: "Yaoundé Convention Center, Cameroon",
    description: "Facilitated discussions between farmers, scientists, and policymakers on implementing sustainable farming practices across the region.",
    longDescription: `The Sustainable Agriculture Summit brought together diverse stakeholders to address the critical intersection of food security and environmental sustainability. Miss Chesah's role as facilitator ensured productive dialogue and actionable outcomes.

**Summit Outcomes:**
- Framework for sustainable farming subsidies
- Partnership agreements with 50 local farms
- Research collaboration with 3 universities
- Policy recommendations submitted to ministry
- Training program launched for 200 farmers

The event featured keynote speeches from international experts, hands-on workshops demonstrating organic farming techniques, and a marketplace showcasing sustainable agricultural products. The summit's recommendations have since influenced regional agricultural policy.`,
    category: "Summit",
    gallery: [
      "/images/plant03.jpeg",
      "/images/plant01.jpeg",
      "/images/plant02.jpeg",
      "/images/plant04.jpeg",
      "/images/plant05.jpeg",
      "/images/plant06.jpeg"
    ],
    featured: false
  },
  {
    id: "youth-climate-action-workshop",
    title: "Youth Climate Action Workshop",
    date: "2023-11-20",
    location: "University of Buea, Cameroon",
    description: "Conducted a series of workshops empowering young students with knowledge and tools to become climate action leaders in their communities.",
    longDescription: `The Youth Climate Action Workshop series was designed to inspire and equip the next generation of environmental leaders. Held over three days at the University of Buea, the program combined theoretical knowledge with practical skills.

**Workshop Components:**
- Climate science fundamentals
- Environmental policy and advocacy
- Project planning and management
- Communication and leadership skills
- Networking with environmental professionals

Over 500 students participated across multiple sessions, with many going on to establish environmental clubs at their institutions. The workshop culminated in a pitch competition where students presented their own climate action projects, with winners receiving seed funding for implementation.`,
    category: "Workshop",
    gallery: [
      // "/images/earth01.jpeg",
      "/images/class/c0.jpeg",
      "/images/class/c1.jpeg",
      "/images/class/c2.jpeg",
      "/images/class/c3.jpeg"
    ],
    featured: true
  },
  {
    id: "sustainable-agriculture-summit2",
    title: "Sustainable Agriculture Summit",
    date: "2024-01-15",
    location: "Yaoundé Convention Center, Cameroon",
    description: "Facilitated discussions between farmers, scientists, and policymakers on implementing sustainable farming practices across the region.",
    longDescription: `The Sustainable Agriculture Summit brought together diverse stakeholders to address the critical intersection of food security and environmental sustainability. Miss Chesah's role as facilitator ensured productive dialogue and actionable outcomes.

**Summit Outcomes:**
- Framework for sustainable farming subsidies
- Partnership agreements with 50 local farms
- Research collaboration with 3 universities
- Policy recommendations submitted to ministry
- Training program launched for 200 farmers

The event featured keynote speeches from international experts, hands-on workshops demonstrating organic farming techniques, and a marketplace showcasing sustainable agricultural products. The summit's recommendations have since influenced regional agricultural policy.`,
    category: "Summit",
    gallery: [
      "/images/plastic01.jpeg",
      "/images/plastic02.jpeg",
      "/images/plastic03.jpeg",
      "/images/plastic04.jpeg",
      "/images/plastic05.jpeg",
      "/images/plastic06.jpeg"
    ],
    featured: false
  },
  {
    id: "world-environment-day-2024",
    title: "World Environment Day 2024",
    date: "2024-06-05",
    location: "Douala, Cameroon",
    description: "Led a groundbreaking environmental awareness campaign focusing on biodiversity conservation and sustainable practices in urban areas.",
    longDescription: `The World Environment Day 2024 celebration was a milestone event that brought together environmental enthusiasts, policymakers, and community leaders from across the region. As the lead coordinator, Miss Chesah Afubai Bei orchestrated a comprehensive program that included:

**Key Highlights:**
- Interactive workshops on sustainable living practices
- Tree planting ceremony with over 500 native species
- Youth engagement programs and environmental education sessions
- Partnership announcements with local government bodies
- Launch of the "Green Communities" initiative

The event successfully raised awareness about pressing environmental issues while fostering a sense of community responsibility towards nature conservation. Over 2,000 participants attended, making it one of the largest environmental gatherings in the region.`,
    category: "Conference",
    gallery: [
      "/images/tree01.jpeg",
      "/images/tree02.jpeg",
      "/images/tree03.jpeg",
      "/images/tree04.jpeg",
      "/images/tree05.jpeg",
      // "/images/event01.jpeg"
    ],
    featured: true
  },
]

export function getEventById(id: string): Event | undefined {
  return events.find(event => event.id === id)
}

export function getFeaturedEvents(): Event[] {
  return events.filter(event => event.featured)
}

export function getAllEvents(): Event[] {
  return events.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}