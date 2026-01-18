
export type TimeUnit = 'second' | 'minute' | 'hour';
export type TimerType = 'countdown' | 'countup' | 'pomodoro';

export interface FaceConfig {
  type: TimerType;
  value: number;
  unit: TimeUnit;
}

export interface Library {
  id: string;
  name: string;
  actions: string[];
}

export interface AppState {
  unlockedStars: number;
  faceConfigs: Record<string, FaceConfig>;
  libraries: Library[];
  faceStats: Record<string, number>;
  history: Array<{ face: string, date: number }>;
}

export interface Constellation {
  name: string;
  stars: Array<{ x: number, y: number }>;
  links: Array<[number, number]>;
  desc: string;
}
