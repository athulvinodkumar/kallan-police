import {
  GameSettings,
  KallanScoringMode,
  Player,
  RoleConfig,
  RoundOutcome,
  RoundPlayerAssignment,
} from '../types/game';

export const DEFAULT_SETTINGS: GameSettings = {
  musicEnabled: true,
  musicVolume: 75,
  sfxEnabled: true,
  sfxVolume: 90,
  animationsEnabled: true,
  malayalamLabels: true,
};

export const INITIAL_PLAYER_NAMES = [
  'Player 1',
  'Player 2',
  'Player 3',
  'Player 4',
  'Player 5',
  'Player 6',
];

export function createInitialPlayers(): Player[] {
  return INITIAL_PLAYER_NAMES.map((name, idx) => ({
    id: `p-${idx + 1}`,
    name,
    avatarIndex: idx,
    totalScore: 0,
    lastRoundDelta: 0,
    lastRoundNote: '',
  }));
}

export function createDefaultRoles(): RoleConfig[] {
  return [
    {
      id: 'role-police',
      type: 'police',
      name: 'Police',
      points: 1000,
      color: 'forest',
      required: true,
      icon: 'local_police',
      description: 'Reveal yourself after everyone peeks and find the Kallan!',
    },
    {
      id: 'role-kallan',
      type: 'kallan',
      name: 'Kallan',
      points: 0,
      scoringMode: 'steal_all',
      color: 'terracotta',
      required: true,
      icon: 'theater_comedy',
      description: 'Blend in with the Citizens. Do not let the Police catch you!',
    },
    {
      id: 'role-citizen',
      type: 'citizen',
      name: 'Citizen',
      points: 500,
      color: 'mustard',
      required: false,
      icon: 'person',
      description: 'Stay calm and help or mislead the Police!',
    },
  ];
}

export function createRajaMantriRoles(): RoleConfig[] {
  return [
    {
      id: 'role-police',
      type: 'police',
      name: 'Police',
      points: 1000,
      color: 'forest',
      required: true,
      icon: 'local_police',
      description: 'Reveal yourself after everyone peeks and find the Kallan!',
    },
    {
      id: 'role-kallan',
      type: 'kallan',
      name: 'Kallan',
      points: 0,
      scoringMode: 'steal_all',
      color: 'terracotta',
      required: true,
      icon: 'theater_comedy',
      description: 'Blend in with the court. Do not let the Police catch you!',
    },
    {
      id: 'role-citizen',
      type: 'citizen',
      name: 'Praja',
      points: 500,
      color: 'mustard',
      required: false,
      icon: 'person',
      description: 'Ordinary villager. Survive the chase to keep your points!',
    },
    {
      id: 'role-raja',
      type: 'custom',
      name: 'Raja',
      points: 900,
      count: 1,
      color: 'mustard',
      required: false,
      icon: 'crown',
      description: 'Royal chit! High points if the Police catches the Kallan.',
    },
    {
      id: 'role-mantri',
      type: 'custom',
      name: 'Mantri',
      points: 750,
      count: 1,
      color: 'forest',
      required: false,
      icon: 'elderly',
      description: 'Royal minister guiding the Police during the village debate.',
    },
  ];
}

export function dealRolesForRound(
  players: Player[],
  roles: RoleConfig[]
): {
  assignments: Record<string, RoundPlayerAssignment>;
  startingPoliceId: string;
  kallanId: string;
} {
  const policeRole = roles.find((r) => r.type === 'police') ?? createDefaultRoles()[0];
  const kallanRole = roles.find((r) => r.type === 'kallan') ?? createDefaultRoles()[1];
  const citizenRole = roles.find((r) => r.type === 'citizen') ?? createDefaultRoles()[2];
  const citizenVariants = roles.filter((r) => r.type === 'custom');

  // Build exact deck of size players.length: 1 Police + 1 Kallan + special Citizen types + base Citizens
  const deck: RoleConfig[] = [policeRole, kallanRole];

  for (const variant of citizenVariants) {
    const qty = Math.max(1, variant.count ?? 1);
    for (let c = 0; c < qty; c++) {
      if (deck.length < players.length) {
        deck.push(variant);
      }
    }
  }

  while (deck.length < players.length) {
    deck.push(citizenRole);
  }

  // Fisher-Yates shuffle
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }

  const assignments: Record<string, RoundPlayerAssignment> = {};
  let startingPoliceId = players[0].id;
  let kallanId = players[1].id;

  players.forEach((player, idx) => {
    const role = deck[idx];
    if (role.type === 'police') {
      startingPoliceId = player.id;
    }
    if (role.type === 'kallan') {
      kallanId = player.id;
    }
    assignments[player.id] = {
      playerId: player.id,
      initialRoleId: role.id,
      initialRoleName: role.name,
      initialRoleType: role.type,
      initialRoleColor: role.color,
      initialRolePoints: role.points,
      initialRoleIcon: role.icon,
      isKallan: role.type === 'kallan',
      eliminatedAsWrongPolice: false,
      hasPeeked: false,
    };
  });

  return { assignments, startingPoliceId, kallanId };
}

export function resolvePoliceVictory(
  players: Player[],
  assignments: Record<string, RoundPlayerAssignment>,
  activePoliceId: string,
  kallanId: string,
  policePoints: number,
  citizenPoints: number,
  kallanScoringMode: KallanScoringMode,
  durationSeconds: number
): {
  updatedPlayers: Player[];
  outcome: RoundOutcome;
} {
  const winner = players.find((p) => p.id === activePoliceId) ?? players[0];
  const kallan = players.find((p) => p.id === kallanId) ?? players[0];
  const winnerAssignment = assignments[activePoliceId];
  const hasCustomCitizenRoles = Object.values(assignments).some(
    (a) => a.initialRoleType === 'custom'
  );

  const winnerPointsEarned =
    winnerAssignment && winnerAssignment.initialRoleType !== 'police'
      ? policePoints + winnerAssignment.initialRolePoints
      : policePoints;

  const updatedPlayers = players.map((p) => {
    const a = assignments[p.id];
    if (!a) return p;

    const jesterBonus = a.jesterBaitBonus ?? 0;
    let delta = 0;
    let note = '';

    if (p.id === activePoliceId) {
      delta = winnerPointsEarned + jesterBonus;
      note =
        jesterBonus > 0
          ? `+${delta.toLocaleString()} pts (incl. +${jesterBonus} Jester bait)`
          : `+${delta.toLocaleString()} pts this round`;
    } else if (p.id === kallanId) {
      delta = 0;
      note = '+0 pts (Caught)';
    } else if (a.eliminatedAsWrongPolice) {
      delta = jesterBonus;
      note =
        jesterBonus > 0
          ? `+${jesterBonus} pts (Jester bait bonus)`
          : '+0 pts (Wrong guess)';
    } else {
      delta = a.initialRolePoints + jesterBonus;
      note =
        a.initialRoleType === 'custom'
          ? `+${delta.toLocaleString()} pts (${a.initialRoleName})`
          : `+${delta.toLocaleString()} pts this round`;
    }

    return {
      ...p,
      totalScore: p.totalScore + delta,
      lastRoundDelta: delta,
      lastRoundNote: note,
    };
  });

  return {
    updatedPlayers,
    outcome: {
      type: 'police_victory',
      winnerId: winner.id,
      winnerName: winner.name,
      winnerPointsEarned,
      kallanId: kallan.id,
      kallanName: kallan.name,
      durationSeconds,
      reason: 'caught',
      citizenPointsEach: citizenPoints,
      hasCustomCitizenRoles,
      kallanScoringMode,
    },
  };
}

export function resolveKallanVictory(
  players: Player[],
  assignments: Record<string, RoundPlayerAssignment>,
  kallanId: string,
  policePoints: number,
  citizenPoints: number,
  kallanRole: RoleConfig,
  durationSeconds: number,
  reason: 'only_kallan_left' | 'timeout'
): {
  updatedPlayers: Player[];
  outcome: RoundOutcome;
} {
  const kallan = players.find((p) => p.id === kallanId) ?? players[0];
  const scoringMode: KallanScoringMode = kallanRole.scoringMode ?? 'steal_all';
  const hasCustomCitizenRoles = Object.values(assignments).some(
    (a) => a.initialRoleType === 'custom'
  );

  let earnedPoints = 0;
  if (scoringMode === 'fixed') {
    earnedPoints = kallanRole.points;
  } else {
    // Steal All: sum of all other roles' points + optional custom bonus points
    let stolenPot = 0;
    players.forEach((p) => {
      const a = assignments[p.id];
      if (!a || p.id === kallanId) return;
      stolenPot += a.initialRoleType === 'police' ? policePoints : a.initialRolePoints;
    });
    earnedPoints = stolenPot + kallanRole.points;
  }

  const updatedPlayers = players.map((p) => {
    if (p.id === kallanId) {
      return {
        ...p,
        totalScore: p.totalScore + earnedPoints,
        lastRoundDelta: earnedPoints,
        lastRoundNote: `+${earnedPoints.toLocaleString()} pts (Escaped!)`,
      };
    }
    return {
      ...p,
      lastRoundDelta: 0,
      lastRoundNote: '+0 pts this round',
    };
  });

  return {
    updatedPlayers,
    outcome: {
      type: 'kallan_victory',
      winnerId: kallan.id,
      winnerName: kallan.name,
      winnerPointsEarned: earnedPoints,
      kallanId: kallan.id,
      kallanName: kallan.name,
      durationSeconds,
      reason,
      citizenPointsEach: citizenPoints,
      hasCustomCitizenRoles,
      kallanScoringMode: scoringMode,
    },
  };
}
