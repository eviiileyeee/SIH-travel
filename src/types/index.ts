export interface User {
    id: number;
    name: string;
    email: string;
    avatar: string;
  }
  
  export interface Coordinates {
    latitude: number;
    longitude: number;
  }
  
  export interface Trip {
    id: number;
    origin: string;
    destination: string;
    mode: 'Train' | 'Auto' | 'Bus' | 'Cab' | 'Walk' | 'Metro' | 'Bike';
    time: string;
    date: string;
    distance: string;
    status: 'pending' | 'confirmed' | 'completed';
    coordinates: {
      start: Coordinates;
      end: Coordinates;
    };
  }
  
  export interface DiaryEntry {
    tripId: number;
    mood: string;
    note: string;
    photo?: string | null;
    date?: string;
  }
  
  export interface Guardian {
    id: number;
    name: string;
    phone: string;
    active: boolean;
  }
  
  export interface AppContextType {
    user: User | null;
    trips: Trip[];
    diaryEntries: DiaryEntry[];
    guardians: Guardian[];
    isGuardianMode: boolean;
    emergencyActive: boolean;
    login: (userData: User) => Promise<void>;
    logout: () => Promise<void>;
    confirmTrip: (tripId: number) => void;
    addDiaryEntry: (entry: DiaryEntry) => void;
    toggleGuardianMode: () => void;
    triggerPanic: () => void;
  }