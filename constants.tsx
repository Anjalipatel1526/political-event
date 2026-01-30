
import { Event, TicketTier } from './types';

export const MOCK_SPEAKERS = [
  {
    id: '1',
    name: 'Hon. James Wilson',
    role: 'PARTY CHAIRMAN',
    imageUrl: 'https://picsum.photos/seed/wilson/200/200'
  },
  {
    id: '2',
    name: 'Dr. Elena Rodriguez',
    role: 'POLICY DIRECTOR',
    imageUrl: 'https://picsum.photos/seed/rodriguez/200/200'
  },
  {
    id: '3',
    name: 'Senator Mark Chen',
    role: 'GUEST SPEAKER',
    imageUrl: 'https://picsum.photos/seed/chen/200/200'
  }
];

export const MOCK_EVENTS: Event[] = [
  {
    id: '1',
    title: 'National Unity Summit',
    date: 'Oct 24, 2024',
    time: '09:00 AM - 05:00 PM',
    location: 'National Mall',
    venue: 'National Convention Centre',
    price: 120,
    isLive: true,
    category: 'Rallies',
    imageUrl: 'https://picsum.photos/seed/summit/800/500',
    description: "Join thousands of citizens for a pivotal moment in our nation's history. This rally focuses on economic stability, unity, and the roadmap for 2025.",
    speakers: MOCK_SPEAKERS
  },
  {
    id: '2',
    title: 'Grassroots Town Hall',
    date: 'Oct 27, 2024',
    time: '02:00 PM - 04:00 PM',
    location: 'Community Center',
    venue: 'Ward 4 Plaza',
    price: 0,
    category: 'Town Halls',
    ward: 'Ward 4',
    imageUrl: 'https://picsum.photos/seed/townhall/400/400',
    description: "Local leadership discussion regarding neighborhood improvements and social services.",
    speakers: [MOCK_SPEAKERS[1]]
  },
  {
    id: '3',
    title: 'Economic Policy Debate',
    date: 'Oct 30, 2024',
    time: '07:00 PM - 09:00 PM',
    location: 'Lincoln Theater',
    venue: 'Main Auditorium',
    price: 45,
    category: 'Conferences',
    imageUrl: 'https://picsum.photos/seed/debate/400/400',
    description: "In-depth analysis of the current fiscal landscape and upcoming tax reforms.",
    speakers: [MOCK_SPEAKERS[0], MOCK_SPEAKERS[2]]
  }
];

export const TICKET_TIERS: TicketTier[] = [
  {
    id: 'std',
    name: 'General Admission',
    price: 45,
    category: 'Standard',
    status: 'Available',
    perks: ['Standard Seating', 'General Entry Access'],
    bannerUrl: 'https://picsum.photos/seed/std/800/400'
  },
  {
    id: 'prm',
    name: 'Premier Access',
    price: 120,
    category: 'Party Members',
    status: '8 Seats Left',
    perks: ['Priority Seating', 'Separate Entry', 'Digital Souvenir', 'ID Required'],
    bannerUrl: 'https://picsum.photos/seed/prm/800/400',
    recommended: true
  },
  {
    id: 'vip',
    name: 'VIP / Leadership',
    price: 0,
    category: 'Dignitaries',
    status: 'Invite Only',
    perks: ['Exclusive for Party Leaders and Admin approved guests.'],
    bannerUrl: 'https://picsum.photos/seed/vip/800/400'
  }
];
