export type ScreenId =
  | 'MAIN_MENU'
  | 'PLAYER_SETUP'
  | 'CUSTOM_ROLE_CONFIG'
  | 'ROUND_CONFIG'
  | 'SECRET_ROLE_REVEAL'
  | 'POLICE_INVESTIGATION'
  | 'WRONG_GUESS_TRANSFER'
  | 'POLICE_VICTORY'
  | 'KALLAN_VICTORY'
  | 'ROUND_SCOREBOARD'
  | 'FINAL_RESULTS'
  | 'SETTINGS'
  | 'GAME_3D';

export type RoleColor = 'forest' | 'terracotta' | 'mustard';

export type RoleType = 'police' | 'kallan' | 'citizen' | 'custom';

export type KallanScoringMode = 'steal_all' | 'fixed';

export type RoundModifierId =
  | 'normal'
  | 'double_stakes'
  | 'speed_round'
  | 'silent_round'
  | 'two_kallans';

export interface RoundModifier {
  id: RoundModifierId;
  title: string;
  description: string;
  badge: string;
}

export interface RoleConfig {
  id: string;
  type: RoleType;
  name: string;
  points: number;
  color: RoleColor;
  required: boolean;
  description: string;
  count?: number;
  icon?: string;
  scoringMode?: KallanScoringMode;
}

export interface Player {
  id: string;
  name: string;
  avatarIndex: number;
  totalScore: number;
  lastRoundDelta: number;
  lastRoundNote: string;
}

export interface RoundPlayerAssignment {
  playerId: string;
  initialRoleId: string;
  initialRoleName: string;
  initialRoleType: RoleType;
  initialRoleColor: RoleColor;
  initialRolePoints: number;
  initialRoleIcon?: string;
  isKallan: boolean;
  eliminatedAsWrongPolice: boolean;
  hasPeeked: boolean;
  jesterBaitBonus?: number;
}

export interface RoundHistoryEntry {
  roundNumber: number;
  outcome: 'police_victory' | 'kallan_victory';
  winnerName: string;
  kallanName: string;
  durationSeconds: number;
  summaryText: string;
}

export interface TransferInfo {
  oldPoliceId: string;
  oldPoliceName: string;
  newPoliceId: string;
  newPoliceName: string;
  newPoliceOriginalRoleName: string;
  newPoliceOriginalPoints: number;
  policePoints: number;
}

export interface RoundOutcome {
  type: 'police_victory' | 'kallan_victory';
  winnerId: string;
  winnerName: string;
  winnerPointsEarned: number;
  kallanId: string;
  kallanName: string;
  durationSeconds: number;
  reason: 'caught' | 'only_kallan_left' | 'timeout';
  citizenPointsEach: number;
  hasCustomCitizenRoles: boolean;
  kallanScoringMode: KallanScoringMode;
  modifier?: RoundModifier | null;
}

export interface PlayerMatchStats {
  correctCatches: number;
  wrongGuesses: number;
  kallanEscapes: number;
  timesFalselyAccused: number;
}

export interface GameSettings {
  musicEnabled: boolean;
  musicVolume: number;
  sfxEnabled: boolean;
  sfxVolume: number;
  animationsEnabled: boolean;
}
