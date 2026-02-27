/** Normalized session for the app. */
export interface Session {
  id: string;
  title: string;
  time: string;
  day: string;
  date: string;
  speakerIds: string[];
  description: string;
  videoId: string | null;
  isBreak: boolean;
}

/** Speaker with optional bio and avatar. */
export interface Speaker {
  id: string;
  name: string;
  bio?: string;
  avatarUrl?: string;
}

/** Venue location with optional sold-out status. */
export interface VenuePlace {
  id: string;
  name: string;
  address: string;
  mapUrl: string;
  imageUrl: string;
  soldOut?: boolean;
}

/** Full conference fixture. */
export interface ConferenceData {
  conference: {
    name: string;
    dates: string[];
    location: string;
  };
  sessions: Session[];
  speakers: Speaker[];
  venue: {
    mainCopy: string;
    places: VenuePlace[];
  };
}
