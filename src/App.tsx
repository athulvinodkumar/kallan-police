import { useEffect, useState } from 'react';
import { HowToPlayModal } from './components/HowToPlayModal';
import { CustomRoleConfigScreen } from './screens/CustomRoleConfigScreen';
import { FinalResultsScreen } from './screens/FinalResultsScreen';
import { KallanVictoryScreen } from './screens/KallanVictoryScreen';
import { MainMenuScreen } from './screens/MainMenuScreen';
import { PlayerSetupScreen } from './screens/PlayerSetupScreen';
import { PoliceInvestigationScreen } from './screens/PoliceInvestigationScreen';
import { PoliceVictoryScreen } from './screens/PoliceVictoryScreen';
import { RoundConfigScreen } from './screens/RoundConfigScreen';
import { RoundScoreboardScreen } from './screens/RoundScoreboardScreen';
import { SecretRoleRevealScreen } from './screens/SecretRoleRevealScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { WrongGuessTransferScreen } from './screens/WrongGuessTransferScreen';
import {
  GameSettings,
  Player,
  RoleConfig,
  RoundHistoryEntry,
  RoundOutcome,
  RoundPlayerAssignment,
  ScreenId,
  TransferInfo,
} from './types/game';
import { BgmMood, soundEngine } from './utils/audio';
import {
  createDefaultRoles,
  createInitialPlayers,
  dealRolesForRound,
  DEFAULT_SETTINGS,
  resolveKallanVictory,
  resolvePoliceVictory,
} from './utils/gameLogic';

const SETTINGS_STORAGE_KEY = 'kallan_police_settings_v1';

function loadSavedSettings(): GameSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<GameSettings>;
    return {
      musicEnabled: parsed.musicEnabled ?? DEFAULT_SETTINGS.musicEnabled,
      musicVolume: parsed.musicVolume ?? DEFAULT_SETTINGS.musicVolume,
      sfxEnabled: parsed.sfxEnabled ?? DEFAULT_SETTINGS.sfxEnabled,
      sfxVolume: parsed.sfxVolume ?? DEFAULT_SETTINGS.sfxVolume,
      animationsEnabled:
        parsed.animationsEnabled ?? DEFAULT_SETTINGS.animationsEnabled,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export default function App() {
  const [screen, setScreen] = useState<ScreenId>('MAIN_MENU');
  const [settings, setSettings] = useState<GameSettings>(loadSavedSettings);
  const [howToPlayOpen, setHowToPlayOpen] = useState(false);

  const [players, setPlayers] = useState<Player[]>(createInitialPlayers);
  const [roles, setRoles] = useState<RoleConfig[]>(createDefaultRoles);
  const [totalRounds, setTotalRounds] = useState<number>(5);
  const [timerSeconds, setTimerSeconds] = useState<number>(45);

  // Active Match State
  const [currentRound, setCurrentRound] = useState<number>(1);
  const [assignments, setAssignments] = useState<
    Record<string, RoundPlayerAssignment>
  >({});
  const [activePoliceId, setActivePoliceId] = useState<string>('');
  const [kallanId, setKallanId] = useState<string>('');
  const [roundElapsedSeconds, setRoundElapsedSeconds] = useState<number>(0);
  const [transferInfo, setTransferInfo] = useState<TransferInfo | null>(null);
  const [roundOutcome, setRoundOutcome] = useState<RoundOutcome | null>(null);
  const [history, setHistory] = useState<RoundHistoryEntry[]>([]);

  useEffect(() => {
    soundEngine.updateSettings(settings);
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [settings]);

  // Unlock Web Audio BGM on the user's first interaction anywhere in the app
  useEffect(() => {
    const handleFirstGesture = () => {
      soundEngine.unlock();
    };
    window.addEventListener('pointerdown', handleFirstGesture, { once: true });
    window.addEventListener('keydown', handleFirstGesture, { once: true });
    return () => {
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
      soundEngine.stopMusic();
    };
  }, []);

  // Switch traditional Kerala BGM arrangement to match each game situation
  useEffect(() => {
    const screenToMood: Record<ScreenId, BgmMood> = {
      MAIN_MENU: 'MENU',
      PLAYER_SETUP: 'MENU',
      CUSTOM_ROLE_CONFIG: 'MENU',
      ROUND_CONFIG: 'MENU',
      SETTINGS: 'MENU',
      SECRET_ROLE_REVEAL: 'REVEAL',
      POLICE_INVESTIGATION: 'INVESTIGATION',
      WRONG_GUESS_TRANSFER: 'TRANSFER',
      POLICE_VICTORY: 'POLICE_VICTORY',
      KALLAN_VICTORY: 'KALLAN_VICTORY',
      ROUND_SCOREBOARD: 'SCOREBOARD',
      FINAL_RESULTS: 'POLICE_VICTORY',
    };
    soundEngine.setMood(screenToMood[screen]);
  }, [screen]);

  const policeRole = roles.find((r) => r.type === 'police') ?? roles[0];
  const kallanRole = roles.find((r) => r.type === 'kallan') ?? roles[1] ?? roles[0];
  const citizenRole = roles.find((r) => r.type === 'citizen') ?? roles[2] ?? roles[0];

  const startRound = (roundNum: number, activePlayers: Player[]) => {
    const dealt = dealRolesForRound(activePlayers, roles);
    setCurrentRound(roundNum);
    setAssignments(dealt.assignments);
    setActivePoliceId(dealt.startingPoliceId);
    setKallanId(dealt.kallanId);
    setRoundElapsedSeconds(0);
    setTransferInfo(null);
    setRoundOutcome(null);
    setScreen('SECRET_ROLE_REVEAL');
  };

  const handleStartMatch = () => {
    const cleanPlayers = players.map((p, idx) => ({
      ...p,
      name: p.name.trim() || `Player ${idx + 1}`,
      totalScore: 0,
      lastRoundDelta: 0,
      lastRoundNote: '',
    }));
    setPlayers(cleanPlayers);
    setHistory([]);
    startRound(1, cleanPlayers);
  };

  const handleNextRound = () => {
    if (currentRound >= totalRounds) {
      setScreen('FINAL_RESULTS');
      return;
    }
    startRound(currentRound + 1, players);
  };

  const handleAccuse = (suspectId: string, turnElapsed: number) => {
    const totalDuration = roundElapsedSeconds + turnElapsed;
    setRoundElapsedSeconds(totalDuration);

    const suspectAssignment = assignments[suspectId];
    const suspectPlayer = players.find((p) => p.id === suspectId);
    const oldPolicePlayer = players.find((p) => p.id === activePoliceId);

    if (!suspectAssignment || !suspectPlayer || !oldPolicePlayer) return;

    if (suspectAssignment.isKallan) {
      const { updatedPlayers, outcome } = resolvePoliceVictory(
        players,
        assignments,
        activePoliceId,
        kallanId,
        policeRole.points,
        citizenRole.points,
        kallanRole.scoringMode ?? 'steal_all',
        totalDuration
      );
      setPlayers(updatedPlayers);
      setRoundOutcome(outcome);
      setHistory((prev) => [
        ...prev,
        {
          roundNumber: currentRound,
          outcome: 'police_victory',
          winnerName: outcome.winnerName,
          kallanName: outcome.kallanName,
          durationSeconds: totalDuration,
          summaryText: `Police (${outcome.winnerName}) caught ${outcome.kallanName}`,
        },
      ]);
      soundEngine.playPoliceVictory();
      setScreen('POLICE_VICTORY');
      return;
    }

    // Wrong guess: old Police loses points and is cleared from suspect pool
    const nextAssignments: Record<string, RoundPlayerAssignment> = {
      ...assignments,
      [activePoliceId]: {
        ...assignments[activePoliceId],
        eliminatedAsWrongPolice: true,
      },
    };
    setAssignments(nextAssignments);

    // Check remaining suspects if suspectId becomes the new Police
    const remainingSuspectsAfterTransfer = players.filter(
      (p) => p.id !== suspectId && !nextAssignments[p.id]?.eliminatedAsWrongPolice
    );

    if (remainingSuspectsAfterTransfer.length <= 1) {
      const { updatedPlayers, outcome } = resolveKallanVictory(
        players,
        nextAssignments,
        kallanId,
        policeRole.points,
        citizenRole.points,
        kallanRole,
        totalDuration,
        'only_kallan_left'
      );
      setPlayers(updatedPlayers);
      setRoundOutcome(outcome);
      setHistory((prev) => [
        ...prev,
        {
          roundNumber: currentRound,
          outcome: 'kallan_victory',
          winnerName: outcome.kallanName,
          kallanName: outcome.kallanName,
          durationSeconds: totalDuration,
          summaryText: `Kallan (${outcome.kallanName}) escaped`,
        },
      ]);
      soundEngine.playKallanVictory();
      setScreen('KALLAN_VICTORY');
      return;
    }

    // Transfer Police badge to the wrongly accused suspect
    setTransferInfo({
      oldPoliceId: oldPolicePlayer.id,
      oldPoliceName: oldPolicePlayer.name,
      newPoliceId: suspectPlayer.id,
      newPoliceName: suspectPlayer.name,
      newPoliceOriginalRoleName: suspectAssignment.initialRoleName,
      newPoliceOriginalPoints: suspectAssignment.initialRolePoints,
      policePoints: policeRole.points,
    });
    setActivePoliceId(suspectPlayer.id);
    soundEngine.playWrongGuess();
    setScreen('WRONG_GUESS_TRANSFER');
  };

  const handleTimeout = (turnElapsed: number) => {
    const totalDuration = roundElapsedSeconds + turnElapsed;
    setRoundElapsedSeconds(totalDuration);

    const { updatedPlayers, outcome } = resolveKallanVictory(
      players,
      assignments,
      kallanId,
      policeRole.points,
      citizenRole.points,
      kallanRole,
      totalDuration,
      'timeout'
    );
    setPlayers(updatedPlayers);
    setRoundOutcome(outcome);
    setHistory((prev) => [
      ...prev,
      {
        roundNumber: currentRound,
        outcome: 'kallan_victory',
        winnerName: outcome.kallanName,
        kallanName: outcome.kallanName,
        durationSeconds: totalDuration,
        summaryText: `Kallan (${outcome.kallanName}) escaped`,
      },
    ]);
    soundEngine.playKallanVictory();
    setScreen('KALLAN_VICTORY');
  };

  const handlePlayAgain = () => {
    setPlayers((prev) =>
      prev.map((p) => ({
        ...p,
        totalScore: 0,
        lastRoundDelta: 0,
        lastRoundNote: '',
      }))
    );
    setHistory([]);
    setCurrentRound(1);
    setRoundOutcome(null);
    setTransferInfo(null);
    setScreen('PLAYER_SETUP');
  };

  const handleResetDefaults = () => {
    setSettings(DEFAULT_SETTINGS);
    setRoles(createDefaultRoles());
    setTotalRounds(5);
    setTimerSeconds(45);
  };

  const activePolicePlayer =
    players.find((p) => p.id === activePoliceId) ?? players[0];

  const activeSuspects = players.filter(
    (p) =>
      p.id !== activePoliceId && !assignments[p.id]?.eliminatedAsWrongPolice
  );

  const oldPolicePlayer = transferInfo
    ? players.find((p) => p.id === transferInfo.oldPoliceId) ?? players[0]
    : players[0];
  const newPolicePlayer = transferInfo
    ? players.find((p) => p.id === transferInfo.newPoliceId) ?? players[0]
    : players[0];

  return (
    <div className="min-h-screen w-full bg-surface-container">
      {screen === 'MAIN_MENU' && (
        <MainMenuScreen
          onPlay={() => setScreen('PLAYER_SETUP')}
          onOpenHowToPlay={() => setHowToPlayOpen(true)}
          onOpenSettings={() => setScreen('SETTINGS')}
        />
      )}

      {screen === 'PLAYER_SETUP' && (
        <PlayerSetupScreen
          players={players}
          roles={roles}
          totalRounds={totalRounds}
          onUpdatePlayers={setPlayers}
          onUpdateRounds={setTotalRounds}
          onBack={() => setScreen('MAIN_MENU')}
          onOpenRoleConfig={() => setScreen('CUSTOM_ROLE_CONFIG')}
          onOpenRoundConfig={() => setScreen('ROUND_CONFIG')}
          onContinue={handleStartMatch}
        />
      )}

      {screen === 'CUSTOM_ROLE_CONFIG' && (
        <CustomRoleConfigScreen
          roles={roles}
          playerCount={players.length}
          onSaveRoles={(updated) => {
            setRoles(updated);
            setScreen('PLAYER_SETUP');
          }}
          onBack={() => setScreen('PLAYER_SETUP')}
        />
      )}

      {screen === 'ROUND_CONFIG' && (
        <RoundConfigScreen
          totalRounds={totalRounds}
          timerSeconds={timerSeconds}
          onUpdateRounds={setTotalRounds}
          onUpdateTimer={setTimerSeconds}
          onBack={() => setScreen('PLAYER_SETUP')}
          onStartMatch={handleStartMatch}
        />
      )}

      {screen === 'SECRET_ROLE_REVEAL' && (
        <SecretRoleRevealScreen
          key={`reveal-r${currentRound}`}
          players={players}
          roles={roles}
          assignments={assignments}
          currentRound={currentRound}
          animationsEnabled={settings.animationsEnabled}
          onCompleteReveal={() => setScreen('POLICE_INVESTIGATION')}
        />
      )}

      {screen === 'POLICE_INVESTIGATION' && activePolicePlayer && (
        <PoliceInvestigationScreen
          activePolice={activePolicePlayer}
          suspects={activeSuspects}
          assignments={assignments}
          timerSeconds={timerSeconds}
          animationsEnabled={settings.animationsEnabled}
          onAccuse={handleAccuse}
          onTimeout={handleTimeout}
        />
      )}

      {screen === 'WRONG_GUESS_TRANSFER' && transferInfo && (
        <WrongGuessTransferScreen
          transfer={transferInfo}
          oldPolice={oldPolicePlayer}
          newPolice={newPolicePlayer}
          animationsEnabled={settings.animationsEnabled}
          onContinue={() => setScreen('POLICE_INVESTIGATION')}
        />
      )}

      {screen === 'POLICE_VICTORY' && roundOutcome && (
        <PoliceVictoryScreen
          currentRound={currentRound}
          totalRounds={totalRounds}
          outcome={roundOutcome}
          onViewScoreboard={() => setScreen('ROUND_SCOREBOARD')}
          onNextRound={handleNextRound}
          onReturnToMenu={() => setScreen('MAIN_MENU')}
        />
      )}

      {screen === 'KALLAN_VICTORY' && roundOutcome && (
        <KallanVictoryScreen
          currentRound={currentRound}
          totalRounds={totalRounds}
          outcome={roundOutcome}
          onViewScoreboard={() => setScreen('ROUND_SCOREBOARD')}
          onNextRound={handleNextRound}
          onReturnToMenu={() => setScreen('MAIN_MENU')}
        />
      )}

      {screen === 'ROUND_SCOREBOARD' && (
        <RoundScoreboardScreen
          players={players}
          currentRound={currentRound}
          totalRounds={totalRounds}
          history={history}
          onNextAction={handleNextRound}
        />
      )}

      {screen === 'FINAL_RESULTS' && (
        <FinalResultsScreen
          players={players}
          totalRounds={totalRounds}
          onPlayAgain={handlePlayAgain}
          onReturnToMenu={() => setScreen('MAIN_MENU')}
        />
      )}

      {screen === 'SETTINGS' && (
        <SettingsScreen
          settings={settings}
          onUpdateSettings={setSettings}
          onResetDefaults={handleResetDefaults}
          onOpenHowToPlay={() => setHowToPlayOpen(true)}
          onBack={() => setScreen('MAIN_MENU')}
        />
      )}

      <HowToPlayModal
        open={howToPlayOpen}
        onClose={() => setHowToPlayOpen(false)}
      />
    </div>
  );
}
