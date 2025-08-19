export interface User {
  id: string;
  email: string;
  role: 'admin' | 'athlete' | 'user';
  profile: UserProfile;
}

export interface UserProfile {
  id: string;
  user_id: string;
  full_name: string;
  avatar_url?: string;
  position?: string;
  height?: number;
  weight?: number;
  birth_date?: string;
  phone?: string;
  emergency_contact?: string;
  role?: 'admin' | 'athlete' | 'user';
  created_at: string;
  updated_at: string;
}

export interface Training {
  id: string;
  title: string;
  description: string;
  type: 'basketball' | 'aerobic' | 'strength';
  date: string;
  duration: number;
  difficulty: 1 | 2 | 3 | 4 | 5;
  exercises: Exercise[];
  assigned_athletes: string[];
  created_by: string;
  created_at: string;
}

export interface Exercise {
  id: string;
  name: string;
  description: string;
  video_url?: string;
  metrics: ExerciseMetric[];
  type: 'basketball' | 'aerobic' | 'strength';
}

export interface ExerciseMetric {
  name: string;
  type: 'number' | 'time' | 'distance';
  unit: string;
  required: boolean;
}

export interface TrainingRecord {
  id: string;
  training_id: string;
  athlete_id: string;
  date: string;
  completed: boolean;
  metrics_data: Record<string, any>;
  sleep_hours?: number;
  notes?: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  type: 'game' | 'training' | 'meeting';
  date: string;
  location: string;
  participants: string[];
  created_by: string;
}

export interface MediaItem {
  id: string;
  url: string;
  type: 'image' | 'video';
  title: string;
  description?: string;
  album_id?: string;
  uploaded_by: string;
  created_at: string;
}

export interface Album {
  id: string;
  title: string;
  description?: string;
  cover_image?: string;
  created_by: string;
  created_at: string;
}

export interface LiveStream {
  id: string;
  title: string;
  youtube_url: string;
  is_active: boolean;
  type: 'lions' | 'nbb' | 'nba';
  scheduled_for: string;
  created_by: string;
}

export interface PlayerOfWeek {
  id: string;
  athlete_id: string;
  week_start: string;
  description: string;
  stats: Record<string, any>;
  image_url?: string;
}