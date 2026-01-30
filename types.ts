
export enum Screen {
  HOME = 'HOME',
  DETAILS = 'DETAILS',
  SELECTION = 'SELECTION',
  CHECKOUT = 'CHECKOUT',
  PASS = 'PASS',
  SCANNER = 'SCANNER'
}

export interface Speaker {
  id: string;
  name: string;
  role: string;
  imageUrl: string;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  venue: string;
  price: number;
  isLive?: boolean;
  category: string;
  ward?: string;
  imageUrl: string;
  description: string;
  speakers: Speaker[];
}

export interface TicketTier {
  id: string;
  name: string;
  price: number;
  category: string;
  status: 'Available' | '8 Seats Left' | 'Invite Only';
  perks: string[];
  bannerUrl: string;
  recommended?: boolean;
}
