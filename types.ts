
export enum ScreenState {
  SPLASH = 'SPLASH',
  INTRO = 'INTRO',
  LOGIN = 'LOGIN',
  VERIFY_DATE = 'VERIFY_DATE',
  VERIFY_NICK = 'VERIFY_NICK',
  COUNTDOWN = 'COUNTDOWN',
  CELEBRATION = 'CELEBRATION',
  DEDICATION = 'DEDICATION',
  VIDEO = 'VIDEO'
}

export interface LoveNote {
  message: string;
  poem: string;
}
