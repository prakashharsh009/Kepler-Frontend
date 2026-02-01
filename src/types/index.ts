export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: string;
}

export interface Team {
  id: string;
  apiId: number;
  name: string;
  leagueId: string;
  stadiumLat: number;
  stadiumLng: number;
  crestUrl?: string;
  homeCity?: string;
}

export interface League {
  id: string;
  apiId: number;
  name: string;
  country: string;
  season?: string;
  tier?: number;
}

export interface Match {
  id: string;
  homeTeamId: string;
  awayTeamId: string;
  stadiumId?: string;
  dateTime: string;
  status: 'scheduled' | 'live' | 'finished' | 'postponed';
  homeScore?: number;
  awayScore?: number;
}

export interface Stadium {
  id: string;
  name: string;
  city: string;
  country: string;
  latitude: number;
  longitude: number;
  capacity?: number;
}

export interface AuthResponse {
  token: string;
  user: User;
}
