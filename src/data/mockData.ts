import { Trip, DiaryEntry, Guardian } from '../types';

export const mockTrips: Trip[] = [
  {
    id: 1,
    origin: 'Indore Railway Station',
    destination: 'Bhopal Junction',
    mode: 'Train',
    time: '10:00 AM - 1:30 PM',
    date: '2024-09-17',
    distance: '185 km',
    status: 'completed',
    coordinates: {
      start: { latitude: 22.7196, longitude: 75.8577 },
      end: { latitude: 23.2599, longitude: 77.4126 },
    },
  },
  {
    id: 2,
    origin: 'Rajwada',
    destination: 'Vijay Nagar',
    mode: 'Auto',
    time: '5:00 PM - 5:30 PM',
    date: '2024-09-17',
    distance: '8.5 km',
    status: 'completed',
    coordinates: {
      start: { latitude: 22.7196, longitude: 75.8577 },
      end: { latitude: 22.7532, longitude: 75.8937 },
    },
  },
  {
    id: 3,
    origin: 'Palasia Square',
    destination: 'Airport',
    mode: 'Cab',
    time: '7:00 AM - 7:45 AM',
    date: '2024-09-16',
    distance: '12 km',
    status: 'completed',
    coordinates: {
      start: { latitude: 22.7282, longitude: 75.8505 },
      end: { latitude: 22.7279, longitude: 75.8013 },
    },
  },
  {
    id: 4,
    origin: 'Home',
    destination: 'Office (TCS)',
    mode: 'Bus',
    time: '9:15 AM - 10:00 AM',
    date: '2024-09-16',
    distance: '15 km',
    status: 'pending',
    coordinates: {
      start: { latitude: 22.7532, longitude: 75.8937 },
      end: { latitude: 22.6708, longitude: 75.9063 },
    },
  },
  {
    id: 5,
    origin: 'Phoenix Mall',
    destination: 'Treasure Island',
    mode: 'Walk',
    time: '6:30 PM - 6:50 PM',
    date: '2024-09-15',
    distance: '1.2 km',
    status: 'completed',
    coordinates: {
      start: { latitude: 22.7244, longitude: 75.8867 },
      end: { latitude: 22.7315, longitude: 75.8921 },
    },
  },
  {
    id: 6,
    origin: 'Indore Central',
    destination: 'Ujjain',
    mode: 'Bus',
    time: '2:00 PM - 3:15 PM',
    date: '2024-09-15',
    distance: '55 km',
    status: 'completed',
    coordinates: {
      start: { latitude: 22.7196, longitude: 75.8577 },
      end: { latitude: 23.1765, longitude: 75.7885 },
    },
  },
  {
    id: 7,
    origin: 'Saket Square',
    destination: 'Brilliant Convention',
    mode: 'Metro',
    time: '11:00 AM - 11:25 AM',
    date: '2024-09-14',
    distance: '6.8 km',
    status: 'completed',
    coordinates: {
      start: { latitude: 22.7074, longitude: 75.8723 },
      end: { latitude: 22.6926, longitude: 75.8669 },
    },
  },
  {
    id: 8,
    origin: 'Khajrana Temple',
    destination: 'Lal Bagh',
    mode: 'Bike',
    time: '8:00 PM - 8:20 PM',
    date: '2024-09-14',
    distance: '4.2 km',
    status: 'completed',
    coordinates: {
      start: { latitude: 22.6953, longitude: 75.8648 },
      end: { latitude: 22.7244, longitude: 75.8867 },
    },
  },
];

export const mockDiaryEntries: DiaryEntry[] = [
  { tripId: 1, mood: '😊', note: 'Great train ride! Comfortable seating and scenic views.', photo: null },
  { tripId: 2, mood: '😓', note: 'Heavy traffic jam but auto driver was friendly and patient.', photo: null },
  { tripId: 3, mood: '😴', note: 'Early morning flight. Driver was on time, smooth ride.', photo: null },
  { tripId: 5, mood: '🚶', note: 'Nice evening walk. Weather was perfect for walking.', photo: null },
  { tripId: 6, mood: '🙏', note: 'Peaceful bus journey to temple city. Divine experience!', photo: null },
  { tripId: 7, mood: '💼', note: 'Quick metro ride to business meeting. Very punctual!', photo: null },
  { tripId: 8, mood: '🏍️', note: 'Fun bike ride after temple visit. Great ending to the day.', photo: null },
];

export const mockGuardians: Guardian[] = [
  { id: 1, name: 'Mom', phone: '+91-9876543210', active: true },
  { id: 2, name: 'Dad', phone: '+91-9876543211', active: false },
  { id: 3, name: 'Brother', phone: '+91-9876543212', active: true },
];


