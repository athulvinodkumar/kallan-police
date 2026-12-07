import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  Player,
  RoleConfig,
  RoundModifier,
  RoundOutcome,
  RoundPlayerAssignment,
  TransferInfo,
} from '../types/game';
import { BgmMood, soundEngine } from '../utils/audio';
import {
  dealRolesForRound,
  getInformantClue,
  resolveKallanVictory,
  resolvePoliceVictory,
  rollRoundModifier,
} from '../utils/gameLogic';
import {
  createCardBackTexture,
  createCardFrontTexture,
  createEmoteTexture,
  createNameplateTexture,
} from './textures';

type Phase3D =
  | 'SETUP_3D'
  | 'REVEAL_3D'
  | 'INVESTIGATION_3D'
  | 'TRANSFER_3D'
  | 'VICTORY_3D'
  | 'FINAL_3D';

interface KallanPolice3DProps {
  initialPlayers: Player[];
  roles: RoleConfig[];
  totalRounds: number;
  timerSeconds: number;
  musicEnabled: boolean;
  onToggleMusic: () => void;
  onExitTo2D: () => void;
}

const PAWN_COLORS = [
  '#356B50',
  '#E87955',
  '#F4B942',
  '#3D7A9E',
  '#8C4A6B',
  '#5A7D3A',
  '#C9643B',
  '#4A5568',
  '#B8860B',
  '#2B6CB0',
  '#9B2C2C',
  '#2F855A',
];

export const KallanPolice3D: React.FC<KallanPolice3DProps> = ({
  initialPlayers,
  roles,
  totalRounds: initialTotalRounds,
  timerSeconds: initialTimerSeconds,
  musicEnabled,
  onToggleMusic,
  onExitTo2D,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  // Match State
  const [phase, setPhase] = useState<Phase3D>('SETUP_3D');
  const [players, setPlayers] = useState<Player[]>(() =>
    initialPlayers.map((p) => ({
      ...p,
      totalScore: 0,
      lastRoundDelta: 0,
      lastRoundNote: '',
    }))
  );
  const [totalRounds, setTotalRounds] = useState(initialTotalRounds);
  const [timerSeconds] = useState(initialTimerSeconds);
  const [modifiersEnabled, setModifiersEnabled] = useState(true);
  const [currentRound, setCurrentRound] = useState(1);
  const [roundModifier, setRoundModifier] = useState<RoundModifier | null>(null);
  const [showModifierBanner, setShowModifierBanner] = useState(false);
  const shakeRef = useRef(0);

  useEffect(() => {
    if (!roundModifier || (phase !== 'REVEAL_3D' && phase !== 'INVESTIGATION_3D')) {
      setShowModifierBanner(false);
      return;
    }
    setShowModifierBanner(true);
    const t = window.setTimeout(() => setShowModifierBanner(false), 3500);
    return () => window.clearTimeout(t);
  }, [roundModifier, phase, currentRound]);

  const [assignments, setAssignments] = useState<
    Record<string, RoundPlayerAssignment>
  >({});
  const [activePoliceId, setActivePoliceId] = useState('');
  const [kallanId, setKallanId] = useState('');
  const [roundElapsed, setRoundElapsed] = useState(0);

  // Reveal State
  const [revealIdx, setRevealIdx] = useState(0);
  const [identityUnlocked, setIdentityUnlocked] = useState(false);
  const [cardFlipped, setCardFlipped] = useState(false);
  const [hasPeeked, setHasPeeked] = useState(false);

  // Investigation State
  const [selectedSuspectId, setSelectedSuspectId] = useState<string | null>(null);
  const [secsLeft, setSecsLeft] = useState(initialTimerSeconds);
  const [paused, setPaused] = useState(false);

  // Outcome State
  const [transferInfo, setTransferInfo] = useState<TransferInfo | null>(null);
  const [roundOutcome, setRoundOutcome] = useState<RoundOutcome | null>(null);

  const policeRole = roles.find((r) => r.type === 'police') ?? roles[0];
  const kallanRole = roles.find((r) => r.type === 'kallan') ?? roles[1] ?? roles[0];
  const citizenRole = roles.find((r) => r.type === 'citizen') ?? roles[2] ?? roles[0];

  // Sync BGM mood with 3D phase
  useEffect(() => {
    const moodMap: Record<Phase3D, BgmMood> = {
      SETUP_3D: 'MENU',
      REVEAL_3D: 'REVEAL',
      INVESTIGATION_3D: secsLeft <= 10 ? 'INVESTIGATION_URGENT' : 'INVESTIGATION',
      TRANSFER_3D: 'TRANSFER',
      VICTORY_3D:
        roundOutcome?.type === 'police_victory' ? 'POLICE_VICTORY' : 'KALLAN_VICTORY',
      FINAL_3D: 'POLICE_VICTORY',
    };
    soundEngine.setMood(moodMap[phase]);
  }, [phase, secsLeft, roundOutcome]);

  // Investigation Countdown
  useEffect(() => {
    if (phase !== 'INVESTIGATION_3D' || paused) return;
    const id = window.setInterval(() => {
      setSecsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          window.setTimeout(() => handleTimeout3D(), 0);
          return 0;
        }
        const next = prev - 1;
        soundEngine.playTick(next <= 10);
        return next;
      });
    }, 1000);
    return () => window.clearInterval(id);
  });

  const effectiveTimerSeconds =
    roundModifier?.id === 'speed_round' ? 15 : timerSeconds;

  const startRound3D = (roundNum: number, activePlayers: Player[]) => {
    const nextModifier = rollRoundModifier(activePlayers.length, modifiersEnabled);
    const dealt = dealRolesForRound(
      activePlayers,
      roles,
      nextModifier?.id === 'two_kallans'
    );
    setCurrentRound(roundNum);
    setRoundModifier(nextModifier);
    setAssignments(dealt.assignments);
    setActivePoliceId(dealt.startingPoliceId);
    setKallanId(dealt.kallanId);
    setRoundElapsed(0);
    setRevealIdx(0);
    setIdentityUnlocked(false);
    setCardFlipped(false);
    setHasPeeked(false);
    setSelectedSuspectId(null);
    setTransferInfo(null);
    setRoundOutcome(null);
    setPhase('REVEAL_3D');
  };

  const handleTimeout3D = () => {
    const totalDuration = roundElapsed + effectiveTimerSeconds;
    const { updatedPlayers, outcome } = resolveKallanVictory(
      players,
      assignments,
      kallanId,
      policeRole.points,
      citizenRole.points,
      kallanRole,
      totalDuration,
      'timeout',
      roundModifier
    );
    setPlayers(updatedPlayers);
    setRoundOutcome(outcome);
    soundEngine.playKallanVictory();
    setPhase('VICTORY_3D');
  };

  const handleAccuse3D = () => {
    if (!selectedSuspectId) return;
    const turnElapsed = Math.max(1, effectiveTimerSeconds - secsLeft);
    const totalDuration = roundElapsed + turnElapsed;
    setRoundElapsed(totalDuration);

    const suspectAssignment = assignments[selectedSuspectId];
    const suspectPlayer = players.find((p) => p.id === selectedSuspectId);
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
        totalDuration,
        roundModifier
      );
      setPlayers(updatedPlayers);
      setRoundOutcome(outcome);
      shakeRef.current = 0.45;
      soundEngine.playPoliceVictory();
      setPhase('VICTORY_3D');
      return;
    }

    const isJesterBait =
      suspectAssignment.initialRoleName.toLowerCase().includes('jester');

    const nextAssignments: Record<string, RoundPlayerAssignment> = {
      ...assignments,
      [activePoliceId]: {
        ...assignments[activePoliceId],
        eliminatedAsWrongPolice: true,
      },
      ...(isJesterBait
        ? {
            [selectedSuspectId]: {
              ...suspectAssignment,
              jesterBaitBonus: (suspectAssignment.jesterBaitBonus ?? 0) + 300,
            },
          }
        : {}),
    };
    setAssignments(nextAssignments);

    const remaining = players.filter(
      (p) => p.id !== selectedSuspectId && !nextAssignments[p.id]?.eliminatedAsWrongPolice
    );
    const remainingKallans = remaining.filter((p) => nextAssignments[p.id]?.isKallan);

    if (
      remaining.length <= 1 ||
      (remaining.length === remainingKallans.length && remainingKallans.length > 0)
    ) {
      const { updatedPlayers, outcome } = resolveKallanVictory(
        players,
        nextAssignments,
        kallanId,
        policeRole.points,
        citizenRole.points,
        kallanRole,
        totalDuration,
        'only_kallan_left',
        roundModifier
      );
      setPlayers(updatedPlayers);
      setRoundOutcome(outcome);
      shakeRef.current = 0.5;
      soundEngine.playKallanVictory();
      setPhase('VICTORY_3D');
      return;
    }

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
    setSelectedSuspectId(null);
    shakeRef.current = 0.65;
    soundEngine.playWrongGuess();
    setPhase('TRANSFER_3D');
  };

  // Keep mutable refs for the Three.js animation & raycasting loop
  const sceneStateRef = useRef({
    phase,
    cardFlipped,
    identityUnlocked,
    selectedSuspectId,
    players,
    assignments,
    activePoliceId,
    roundOutcome,
  });
  sceneStateRef.current = {
    phase,
    cardFlipped,
    identityUnlocked,
    selectedSuspectId,
    players,
    assignments,
    activePoliceId,
    roundOutcome,
  };

  const onSelectSuspectRef = useRef((id: string) => {
    soundEngine.playPlayerSelect();
    setSelectedSuspectId(id);
  });

  const onToggleCardRef = useRef((flip: boolean) => {
    if (!sceneStateRef.current.identityUnlocked) return;
    if (flip) {
      soundEngine.playPaperRustle();
      soundEngine.playCardPeek();
      setHasPeeked(true);
    }
    setCardFlipped(flip);
  });

  // --- Three.js Scene Lifecycle ---
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 430;
    const height = container.clientHeight || 720;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#F7E9C8');

    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 100);
    camera.position.set(0, 5.2, 7.2);
    camera.lookAt(0, 0.4, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Warm Village Lighting
    const ambient = new THREE.AmbientLight('#FFF7E2', 0.85);
    scene.add(ambient);

    const sun = new THREE.DirectionalLight('#FFF2CC', 1.25);
    sun.position.set(5, 9, 6);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    scene.add(sun);

    // Dramatic Interrogation Spotlight
    const spotLight = new THREE.SpotLight('#FFF2CC', 0.2, 18, Math.PI / 6, 0.55, 1);
    spotLight.position.set(0, 6.2, 2.2);
    spotLight.castShadow = true;
    scene.add(spotLight);
    scene.add(spotLight.target);

    const bangEmoteTex = createEmoteTexture('!', '#E87955');

    // Low-Poly Wooden Tabletop + Green Felt Mat
    const tableGroup = new THREE.Group();
    const woodRim = new THREE.Mesh(
      new THREE.CylinderGeometry(4.4, 4.6, 0.35, 16),
      new THREE.MeshStandardMaterial({ color: '#6E472B', roughness: 0.75 })
    );
    woodRim.position.y = -0.18;
    woodRim.receiveShadow = true;
    tableGroup.add(woodRim);

    const feltTop = new THREE.Mesh(
      new THREE.CylinderGeometry(4.0, 4.0, 0.38, 16),
      new THREE.MeshStandardMaterial({ color: '#356B50', roughness: 0.88 })
    );
    feltTop.position.y = -0.16;
    feltTop.receiveShadow = true;
    tableGroup.add(feltTop);

    const goldRing = new THREE.Mesh(
      new THREE.TorusGeometry(4.02, 0.06, 8, 32),
      new THREE.MeshStandardMaterial({ color: '#F4B942', roughness: 0.35, metalness: 0.2 })
    );
    goldRing.rotation.x = Math.PI / 2;
    goldRing.position.y = 0.04;
    tableGroup.add(goldRing);
    scene.add(tableGroup);

    // 3D Interactive Role Card (for REVEAL_3D)
    const backTex = createCardBackTexture();
    let frontTex = createCardFrontTexture('CITIZEN', 'citizen', '500 pts');
    const cardMatSide = new THREE.MeshStandardMaterial({ color: '#292820' });
    const cardMatBack = new THREE.MeshStandardMaterial({ map: backTex, roughness: 0.45 });
    const cardMatFront = new THREE.MeshStandardMaterial({ map: frontTex, roughness: 0.45 });

    const cardMesh = new THREE.Mesh(
      new THREE.BoxGeometry(2.1, 2.95, 0.06),
      [cardMatSide, cardMatSide, cardMatSide, cardMatSide, cardMatBack, cardMatFront]
    );
    cardMesh.position.set(0, 1.8, 1.4);
    cardMesh.castShadow = true;
    cardMesh.name = 'ROLE_CARD_3D';
    scene.add(cardMesh);

    // Suspect Pawns Group (for INVESTIGATION_3D / SETUP_3D)
    const pawnsGroup = new THREE.Group();
    scene.add(pawnsGroup);

    const pawnMeshes: {
      playerId: string;
      group: THREE.Group;
      ring: THREE.Mesh;
      hitMesh: THREE.Mesh;
      emoteSprite?: THREE.Sprite;
      basePos: THREE.Vector3;
    }[] = [];

    // Build Stylized Low-Poly Humanoid 3D Character for each player
    const buildCharacterMesh = (
      p: Player,
      opts?: { isWinner?: boolean; isPolice?: boolean }
    ): THREE.Group => {
      const charGroup = new THREE.Group();
      const shirtColor = PAWN_COLORS[p.avatarIndex % PAWN_COLORS.length];
      const skinTone = p.avatarIndex % 3 === 1 ? '#D99B66' : '#F3BA8A';
      const shirtMat = new THREE.MeshStandardMaterial({ color: shirtColor, roughness: 0.55 });
      const pantsMat = new THREE.MeshStandardMaterial({ color: '#292820', roughness: 0.7 });
      const skinMat = new THREE.MeshStandardMaterial({ color: skinTone, roughness: 0.6 });
      const darkMat = new THREE.MeshStandardMaterial({ color: '#1A1915', roughness: 0.4 });

      // Player Base Disc
      const base = new THREE.Mesh(
        new THREE.CylinderGeometry(0.42, 0.46, 0.06, 16),
        new THREE.MeshStandardMaterial({ color: '#F7E9C8', roughness: 0.5 })
      );
      base.position.y = 0.03;
      base.receiveShadow = true;
      charGroup.add(base);

      // Legs & Shoes
      [-0.12, 0.12].forEach((lx) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.34, 0.14), pantsMat);
        leg.position.set(lx, 0.23, 0);
        leg.castShadow = true;
        charGroup.add(leg);

        const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.09, 0.22), darkMat);
        shoe.position.set(lx, 0.08, 0.04);
        shoe.castShadow = true;
        charGroup.add(shoe);
      });

      // Torso / Shirt
      const torso = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.46, 0.24), shirtMat);
      torso.position.y = 0.62;
      torso.castShadow = true;
      charGroup.add(torso);

      // Left & Right Arms (stored on userData for victory dances)
      const arms: THREE.Group[] = [];
      [-0.3, 0.3].forEach((ax, idx) => {
        const armPivot = new THREE.Group();
        armPivot.position.set(ax, 0.8, 0);

        const arm = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.38, 0.13), shirtMat);
        arm.position.set(0, -0.18, 0);
        arm.rotation.z = idx === 0 ? 0.18 : -0.18;
        arm.castShadow = true;
        armPivot.add(arm);

        const hand = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 8), skinMat);
        hand.position.set(idx === 0 ? -0.04 : 0.04, -0.38, 0);
        armPivot.add(hand);

        charGroup.add(armPivot);
        arms.push(armPivot);
      });
      charGroup.userData.leftArm = arms[0];
      charGroup.userData.rightArm = arms[1];

      // Neck & Head
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.1, 8), skinMat);
      neck.position.y = 0.88;
      charGroup.add(neck);

      const head = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.34, 0.34), skinMat);
      head.position.y = 1.08;
      head.castShadow = true;
      charGroup.add(head);

      // Eyes
      [-0.08, 0.08].forEach((ex) => {
        const eye = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.06, 0.04), darkMat);
        eye.position.set(ex, 1.09, 0.17);
        charGroup.add(eye);
      });

      // Hair / Cap variety by avatarIndex
      const style = p.avatarIndex % 4;
      if (style === 0) {
        // Cap with brim
        const cap = new THREE.Mesh(
          new THREE.BoxGeometry(0.39, 0.14, 0.38),
          new THREE.MeshStandardMaterial({ color: '#356B50', roughness: 0.5 })
        );
        cap.position.set(0, 1.27, 0);
        cap.castShadow = true;
        charGroup.add(cap);

        const brim = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.05, 0.18), darkMat);
        brim.position.set(0, 1.22, 0.22);
        charGroup.add(brim);
      } else if (style === 1) {
        // Spiky Hair
        const hair = new THREE.Mesh(
          new THREE.BoxGeometry(0.38, 0.14, 0.36),
          new THREE.MeshStandardMaterial({ color: '#5C2614', roughness: 0.7 })
        );
        hair.position.set(0, 1.26, -0.01);
        hair.castShadow = true;
        charGroup.add(hair);
      } else if (style === 2) {
        // Gold Crown / Headband
        const hair = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.13, 0.36), darkMat);
        hair.position.set(0, 1.26, -0.01);
        charGroup.add(hair);

        const band = new THREE.Mesh(
          new THREE.BoxGeometry(0.4, 0.06, 0.38),
          new THREE.MeshStandardMaterial({ color: '#F4B942', roughness: 0.4 })
        );
        band.position.set(0, 1.2, 0);
        charGroup.add(band);
      } else {
        // Sleek Hair + Glasses
        const hair = new THREE.Mesh(
          new THREE.BoxGeometry(0.39, 0.15, 0.37),
          new THREE.MeshStandardMaterial({ color: '#292820', roughness: 0.6 })
        );
        hair.position.set(0, 1.26, -0.01);
        charGroup.add(hair);

        const glasses = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.08, 0.05), darkMat);
        glasses.position.set(0, 1.09, 0.18);
        charGroup.add(glasses);
      }

      // Optional 3D Golden Crown for 1st-place Winner
      if (opts?.isWinner) {
        const crownMat = new THREE.MeshStandardMaterial({
          color: '#F4B942',
          roughness: 0.3,
          metalness: 0.35,
        });
        const crownBase = new THREE.Mesh(
          new THREE.CylinderGeometry(0.18, 0.16, 0.1, 8),
          crownMat
        );
        crownBase.position.set(0, 1.4, 0);
        charGroup.add(crownBase);

        [-0.11, 0, 0.11].forEach((cx) => {
          const spike = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.12, 4), crownMat);
          spike.position.set(cx, 1.5, 0.06);
          charGroup.add(spike);
        });
      }

      // Optional 3D Police Badge on Chest
      if (opts?.isPolice) {
        const badge = new THREE.Mesh(
          new THREE.CylinderGeometry(0.07, 0.07, 0.03, 6),
          new THREE.MeshStandardMaterial({ color: '#F4B942', roughness: 0.3 })
        );
        badge.rotation.x = Math.PI / 2;
        badge.position.set(0.11, 0.72, 0.13);
        charGroup.add(badge);
      }

      return charGroup;
    };

    // 3D Podium Group (for VICTORY_3D & FINAL_3D)
    const podiumGroup = new THREE.Group();
    const podiumSpecs = [
      { x: 0, h: 1.05, color: '#F4B942' }, // 1st Place Center
      { x: -1.45, h: 0.68, color: '#356B50' }, // 2nd Place Left
      { x: 1.45, h: 0.46, color: '#E87955' }, // 3rd Place Right
    ];
    podiumSpecs.forEach((spec) => {
      const block = new THREE.Mesh(
        new THREE.BoxGeometry(1.18, spec.h, 1.18),
        new THREE.MeshStandardMaterial({ color: spec.color, roughness: 0.5 })
      );
      block.position.set(spec.x, spec.h / 2, 0);
      block.castShadow = true;
      block.receiveShadow = true;
      podiumGroup.add(block);

      const trim = new THREE.Mesh(
        new THREE.BoxGeometry(1.24, 0.08, 1.24),
        new THREE.MeshStandardMaterial({ color: '#292820', roughness: 0.6 })
      );
      trim.position.set(spec.x, spec.h + 0.02, 0);
      podiumGroup.add(trim);
    });
    podiumGroup.visible = false;
    scene.add(podiumGroup);

    const rebuildPawns = (
      list: Player[],
      policeId: string,
      assignMap: Record<string, RoundPlayerAssignment>,
      currentPhase: Phase3D,
      outcome: RoundOutcome | null
    ) => {
      while (pawnsGroup.children.length > 0) {
        pawnsGroup.remove(pawnsGroup.children[0]);
      }
      pawnMeshes.length = 0;

      if (currentPhase === 'VICTORY_3D' || currentPhase === 'FINAL_3D') {
        const sortedByScore = [...list].sort((a, b) => b.totalScore - a.totalScore);
        let podiumPlayers: Player[] = [];
        if (currentPhase === 'VICTORY_3D' && outcome) {
          const champId =
            outcome.type === 'police_victory' ? outcome.winnerId : outcome.kallanId;
          const champ = list.find((p) => p.id === champId) ?? sortedByScore[0];
          const others = sortedByScore.filter((p) => p.id !== champ?.id);
          podiumPlayers = [champ, others[0], others[1]].filter(Boolean) as Player[];
        } else {
          podiumPlayers = sortedByScore.slice(0, 3);
        }

        const slots = [
          { x: 0, y: 1.09 },
          { x: -1.45, y: 0.72 },
          { x: 1.45, y: 0.5 },
        ];

        podiumPlayers.forEach((p, idx) => {
          const slot = slots[idx] ?? slots[0];
          const g = buildCharacterMesh(p, {
            isWinner: idx === 0,
            isPolice: p.id === policeId,
          });
          g.position.set(slot.x, slot.y, 0);
          g.rotation.y = 0;

          const nameTex = createNameplateTexture(p.name, idx === 0);
          const sprite = new THREE.Sprite(
            new THREE.SpriteMaterial({ map: nameTex, transparent: true })
          );
          sprite.position.set(0, 1.72, 0);
          sprite.scale.set(1.25, 0.35, 1);
          g.add(sprite);

          pawnsGroup.add(g);
          pawnMeshes.push({
            playerId: p.id,
            group: g,
            ring: new THREE.Mesh(),
            hitMesh: new THREE.Mesh(),
            basePos: new THREE.Vector3(slot.x, slot.y, 0),
          });
        });
        return;
      }

      const visiblePlayers =
        currentPhase === 'INVESTIGATION_3D'
          ? list.filter(
              (p) => p.id !== policeId && !assignMap[p.id]?.eliminatedAsWrongPolice
            )
          : list;

      const count = Math.max(1, visiblePlayers.length);
      const isVoting = currentPhase === 'INVESTIGATION_3D';

      visiblePlayers.forEach((p, idx) => {
        let x = 0;
        let z = 0;

        if (isVoting) {
          // Two-row staggered theater lineup facing the camera so ALL players fit in portrait view
          const cols = count <= 4 ? count : Math.ceil(count / 2);
          const row = count <= 4 ? 0 : Math.floor(idx / cols);
          const col = count <= 4 ? idx : idx % cols;
          const rowCount =
            count <= 4 ? count : row === 0 ? cols : count - cols;
          const spacingX = rowCount <= 3 ? 1.45 : rowCount <= 4 ? 1.15 : 0.95;
          x = (col - (rowCount - 1) / 2) * spacingX;
          z = row === 0 ? -0.95 : 1.05;
        } else {
          const radius = count <= 5 ? 1.9 : 2.3;
          const angle = (idx / count) * Math.PI * 2 - Math.PI / 2;
          x = Math.cos(angle) * radius;
          z = Math.sin(angle) * radius;
        }

        const g = buildCharacterMesh(p);
        g.position.set(x, 0.05, z);
        if (isVoting) {
          // Face forward toward the player/camera
          g.rotation.y = 0;
        } else {
          g.lookAt(0, 0.05, 0);
        }

        // Selection Ring
        const ring = new THREE.Mesh(
          new THREE.RingGeometry(0.46, 0.6, 24),
          new THREE.MeshBasicMaterial({ color: '#F4B942', side: THREE.DoubleSide })
        );
        ring.rotation.x = -Math.PI / 2;
        ring.position.y = 0.02;
        ring.visible = false;
        g.add(ring);

        // Nameplate Sprite above character
        const nameTex = createNameplateTexture(p.name, false);
        const sprite = new THREE.Sprite(
          new THREE.SpriteMaterial({ map: nameTex, transparent: true })
        );
        sprite.position.set(0, 1.68, 0);
        sprite.scale.set(1.25, 0.35, 1);
        g.add(sprite);

        // Floating Emote Sprite above nameplate ('!' or '?')
        const emoteSprite = new THREE.Sprite(
          new THREE.SpriteMaterial({ map: bangEmoteTex, transparent: true })
        );
        emoteSprite.position.set(0, 2.15, 0);
        emoteSprite.scale.set(0.48, 0.48, 1);
        emoteSprite.visible = false;
        g.add(emoteSprite);

        // Invisible Hitbox for Easy Tapping
        const hit = new THREE.Mesh(
          new THREE.CylinderGeometry(0.5, 0.5, 1.6, 8),
          new THREE.MeshBasicMaterial({ visible: false })
        );
        hit.position.y = 0.8;
        hit.userData = { suspectId: p.id };
        g.add(hit);

        pawnsGroup.add(g);
        pawnMeshes.push({
          playerId: p.id,
          group: g,
          ring,
          hitMesh: hit,
          emoteSprite,
          basePos: new THREE.Vector3(x, 0.05, z),
        });
      });
    };

    // 3D Confetti Particles
    const confettiGroup = new THREE.Group();
    const confettiPieces: { mesh: THREE.Mesh; vel: THREE.Vector3; rot: THREE.Vector3 }[] = [];
    const confColors = ['#F4B942', '#356B50', '#E87955', '#F7E9C8'];
    for (let i = 0; i < 32; i++) {
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 0.14, 0.04),
        new THREE.MeshStandardMaterial({ color: confColors[i % confColors.length] })
      );
      m.position.set((Math.random() - 0.5) * 5, 2 + Math.random() * 3, (Math.random() - 0.5) * 4);
      confettiGroup.add(m);
      confettiPieces.push({
        mesh: m,
        vel: new THREE.Vector3(
          (Math.random() - 0.5) * 0.02,
          -0.02 - Math.random() * 0.025,
          (Math.random() - 0.5) * 0.02
        ),
        rot: new THREE.Vector3(Math.random() * 0.08, Math.random() * 0.08, Math.random() * 0.08),
      });
    }
    confettiGroup.visible = false;
    scene.add(confettiGroup);

    // Raycaster for 3D Interaction
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const getPointerCoords = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const handlePointerDown = (e: PointerEvent) => {
      getPointerCoords(e);
      raycaster.setFromCamera(pointer, camera);
      const st = sceneStateRef.current;

      if (st.phase === 'REVEAL_3D' && st.identityUnlocked) {
        const cardHits = raycaster.intersectObject(cardMesh);
        if (cardHits.length > 0) {
          onToggleCardRef.current(true);
        }
      } else if (st.phase === 'INVESTIGATION_3D') {
        const hitTargets = pawnMeshes.map((pm) => pm.hitMesh);
        const hits = raycaster.intersectObjects(hitTargets);
        if (hits.length > 0) {
          const suspectId = hits[0].object.userData.suspectId as string | undefined;
          if (suspectId) {
            onSelectSuspectRef.current(suspectId);
          }
        }
      }
    };

    const handlePointerUp = () => {
      if (sceneStateRef.current.phase === 'REVEAL_3D' && sceneStateRef.current.cardFlipped) {
        onToggleCardRef.current(false);
      }
    };

    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointerup', handlePointerUp);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 430;
      const h = container.clientHeight || 720;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Track state changes to rebuild pawns/card texture only when needed
    let lastPawnKey = '';
    let lastCardKey = '';
    let animId = 0;
    let clock = 0;

    const animate = () => {
      animId = window.requestAnimationFrame(animate);
      clock += 0.016;
      const st = sceneStateRef.current;

      // Rebuild pawns if player list / phase / police changed
      const pawnKey = `${st.phase}|${st.activePoliceId}|${st.roundOutcome?.winnerId ?? ''}|${st.players.length}|${Object.values(
        st.assignments
      )
        .filter((a) => a.eliminatedAsWrongPolice)
        .map((a) => a.playerId)
        .join(',')}`;
      if (pawnKey !== lastPawnKey) {
        lastPawnKey = pawnKey;
        rebuildPawns(st.players, st.activePoliceId, st.assignments, st.phase, st.roundOutcome);
      }

      // Update Card Texture on REVEAL_3D
      if (st.phase === 'REVEAL_3D') {
        const curPlayer = st.players[revealIdx] ?? st.players[0];
        const a = st.assignments[curPlayer?.id];
        const cardKey = `${curPlayer?.id}|${a?.initialRoleName}|${a?.initialRolePoints}`;
        if (cardKey !== lastCardKey && a) {
          lastCardKey = cardKey;
          frontTex.dispose();
          frontTex = createCardFrontTexture(
            a.initialRoleName,
            a.initialRoleType,
            `${a.initialRolePoints.toLocaleString()} pts`
          );
          cardMatFront.map = frontTex;
          cardMatFront.needsUpdate = true;
        }
      }

      // Camera & Object Choreography per Phase
      if (st.phase === 'REVEAL_3D') {
        cardMesh.visible = true;
        pawnsGroup.visible = false;
        podiumGroup.visible = false;
        confettiGroup.visible = false;

        camera.position.lerp(new THREE.Vector3(0, 1.9, 6.8), 0.08);
        camera.lookAt(0, 1.65, 0);

        const targetRotY = st.cardFlipped ? Math.PI : 0;
        cardMesh.rotation.y += (targetRotY - cardMesh.rotation.y) * 0.14;
        cardMesh.position.y = 1.65 + Math.sin(clock * 2.2) * 0.05;
      } else if (st.phase === 'INVESTIGATION_3D') {
        cardMesh.visible = false;
        pawnsGroup.visible = true;
        podiumGroup.visible = false;
        confettiGroup.visible = false;

        // Pull camera back based on aspect ratio so all characters fit comfortably in portrait view
        const camZ = camera.aspect < 0.7 ? 9.2 : 7.0;
        camera.position.lerp(new THREE.Vector3(0, 4.6, camZ), 0.08);
        camera.lookAt(0, 0.55, 0.1);
        pawnsGroup.rotation.y += (0 - pawnsGroup.rotation.y) * 0.1;

        const selectedPm = pawnMeshes.find((pm) => pm.playerId === st.selectedSuspectId);

        // Dramatic Spotlight on selected suspect
        if (selectedPm) {
          ambient.intensity += (0.42 - ambient.intensity) * 0.1;
          spotLight.intensity += (4.2 - spotLight.intensity) * 0.12;
          spotLight.target.position.lerp(
            new THREE.Vector3(selectedPm.basePos.x, 0.8, selectedPm.basePos.z),
            0.18
          );
          spotLight.target.updateMatrixWorld();
        } else {
          ambient.intensity += (0.85 - ambient.intensity) * 0.1;
          spotLight.intensity += (0.2 - spotLight.intensity) * 0.12;
        }

        pawnMeshes.forEach((pm) => {
          const isSel = pm.playerId === st.selectedSuspectId;
          pm.ring.visible = isSel;
          const targetY = isSel ? 0.55 + Math.sin(clock * 6) * 0.06 : 0.05;
          pm.group.position.y += (targetY - pm.group.position.y) * 0.15;

          if (pm.emoteSprite) {
            if (isSel) {
              pm.emoteSprite.visible = true;
              (pm.emoteSprite.material as THREE.SpriteMaterial).map = bangEmoteTex;
              pm.emoteSprite.position.y = 2.12 + Math.sin(clock * 7) * 0.06;
            } else {
              pm.emoteSprite.visible = false;
            }
          }
        });
      } else if (st.phase === 'VICTORY_3D' || st.phase === 'FINAL_3D') {
        cardMesh.visible = false;
        pawnsGroup.visible = true;
        podiumGroup.visible = true;
        confettiGroup.visible = true;

        const camZ = camera.aspect < 0.7 ? 7.6 : 6.2;
        camera.position.lerp(new THREE.Vector3(0, 3.2, camZ), 0.06);
        camera.lookAt(0, 1.35, 0);
        pawnsGroup.rotation.y += (0 - pawnsGroup.rotation.y) * 0.1;

        // Small Victory Dances for the Podium Characters
        pawnMeshes.forEach((pm, idx) => {
          const isWinner = idx === 0;
          const speed = isWinner ? 8.5 : 5.0;
          const hop = Math.abs(Math.sin(clock * speed + idx)) * (isWinner ? 0.28 : 0.12);
          pm.group.position.y = pm.basePos.y + hop;
          pm.group.rotation.y = Math.sin(clock * (isWinner ? 4.2 : 2.2) + idx) * (isWinner ? 0.45 : 0.18);
          pm.group.rotation.z = Math.sin(clock * speed + idx) * (isWinner ? 0.09 : 0.04);

          const leftArm = pm.group.userData.leftArm as THREE.Group | undefined;
          const rightArm = pm.group.userData.rightArm as THREE.Group | undefined;
          if (leftArm && rightArm) {
            if (isWinner) {
              leftArm.rotation.z = 2.4 + Math.sin(clock * 11) * 0.45;
              rightArm.rotation.z = -2.4 - Math.sin(clock * 11) * 0.45;
            } else {
              leftArm.rotation.z = 1.1 + Math.sin(clock * 7 + idx) * 0.35;
              rightArm.rotation.z = -1.1 - Math.sin(clock * 7 + idx) * 0.35;
            }
          }
        });

        confettiPieces.forEach((cp) => {
          cp.mesh.position.add(cp.vel);
          cp.mesh.rotation.x += cp.rot.x;
          cp.mesh.rotation.y += cp.rot.y;
          if (cp.mesh.position.y < 0.1) {
            cp.mesh.position.y = 4.2;
          }
        });
      } else {
        cardMesh.visible = false;
        pawnsGroup.visible = true;
        podiumGroup.visible = false;
        confettiGroup.visible = false;
        ambient.intensity += (0.85 - ambient.intensity) * 0.1;
        spotLight.intensity += (0.2 - spotLight.intensity) * 0.12;

        camera.position.lerp(new THREE.Vector3(0, 5.0, 6.8), 0.06);
        camera.lookAt(0, 0.3, 0);
        pawnsGroup.rotation.y += 0.004;
      }

      // Impact Camera Shake
      if (shakeRef.current > 0.01) {
        const s = shakeRef.current;
        camera.position.x += (Math.random() - 0.5) * s * 0.35;
        camera.position.y += (Math.random() - 0.5) * s * 0.25;
        shakeRef.current *= 0.88;
      } else {
        shakeRef.current = 0;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointerup', handlePointerUp);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      backTex.dispose();
      frontTex.dispose();
      bangEmoteTex.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [revealIdx]);

  const activePolice = players.find((p) => p.id === activePoliceId) ?? players[0];
  const currentRevealPlayer = players[revealIdx] ?? players[0];
  const sortedPlayers = [...players].sort((a, b) => b.totalScore - a.totalScore);
  const selectedSuspect = players.find((p) => p.id === selectedSuspectId) ?? null;
  const currentRevealClue = getInformantClue(
    currentRevealPlayer.id,
    players,
    assignments
  );

  return (
    <div className="min-h-screen w-full max-w-[430px] mx-auto relative overflow-hidden bg-surface shadow-[0_0_40px_rgba(41,40,32,0.12)] flex flex-col">
      {/* Full-Height 3D WebGL Viewport */}
      <div ref={mountRef} className="absolute inset-0 w-full h-full z-0" />

      {/* Top Floating 3D HUD Bar */}
      <header className="relative z-10 px-4 pt-4 flex items-center justify-between gap-2 pointer-events-none">
        <button
          type="button"
          onClick={() => {
            soundEngine.playTap();
            onExitTo2D();
          }}
          className="pointer-events-auto h-10 px-3.5 bg-surface-container-low text-on-surface comic-btn inline-flex items-center gap-1.5 font-label text-label-md uppercase cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            arrow_back
          </span>
          <span>2D Menu</span>
        </button>

        <div className="flex items-center gap-2 pointer-events-auto">
          <span className="bg-tertiary text-on-tertiary border-2 border-dark-ink px-3 py-1 rounded-sm font-stamp text-stamp-sm shadow-[2px_2px_0_#292820]">
            3D MODE • R{currentRound}/{totalRounds}
          </span>
          <button
            type="button"
            onClick={onToggleMusic}
            aria-label={musicEnabled ? 'Mute music' : 'Unmute music'}
            className="w-10 h-10 bg-surface-container-low text-on-surface comic-btn flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              {musicEnabled ? 'volume_up' : 'volume_off'}
            </span>
          </button>
        </div>
      </header>

      {/* Phase-Specific Floating HUDs */}
      <div className="relative z-10 flex-1 flex flex-col justify-between px-4 py-4 pointer-events-none">
        {phase === 'SETUP_3D' && (
          <>
            <div className="comic-panel p-3.5 text-center pointer-events-auto mt-1">
              <span className="font-stamp text-stamp-sm bg-primary text-on-primary px-2.5 py-0.5 rounded-sm uppercase">
                3D Tabletop Edition
              </span>
              <h1 className="font-display text-[26px] text-on-surface mt-1">
                Gather Around the Table
              </h1>
              <div className="grid grid-cols-2 gap-2.5 mt-3">
                {/* Player Count Stepper */}
                <div className="bg-surface border-2 border-dark-ink rounded-lg p-2 flex flex-col items-center gap-1">
                  <span className="font-label text-[11px] text-on-surface-variant uppercase">
                    Players (3–12)
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={players.length <= 3}
                      onClick={() => {
                        if (players.length <= 3) return;
                        soundEngine.playRemovePlayer();
                        setPlayers((prev) => prev.slice(0, -1));
                      }}
                      className="w-8 h-8 bg-surface-container-low comic-btn disabled:opacity-45 font-title cursor-pointer"
                    >
                      -
                    </button>
                    <span className="font-display text-[22px] w-7 text-center tabular-nums">
                      {players.length}
                    </span>
                    <button
                      type="button"
                      disabled={players.length >= 12}
                      onClick={() => {
                        if (players.length >= 12) return;
                        soundEngine.playAddPlayer();
                        setPlayers((prev) => [
                          ...prev,
                          {
                            id: `p-3d-${Date.now()}-${prev.length + 1}`,
                            name: `Player ${prev.length + 1}`,
                            avatarIndex: prev.length % 10,
                            totalScore: 0,
                            lastRoundDelta: 0,
                            lastRoundNote: '',
                          },
                        ]);
                      }}
                      className="w-8 h-8 bg-tertiary comic-btn font-title cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Rounds Stepper */}
                <div className="bg-surface border-2 border-dark-ink rounded-lg p-2 flex flex-col items-center gap-1">
                  <span className="font-label text-[11px] text-on-surface-variant uppercase">
                    Rounds (1–15)
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={totalRounds <= 1}
                      onClick={() => {
                        if (totalRounds > 1) {
                          soundEngine.playTap();
                          setTotalRounds((r) => r - 1);
                        }
                      }}
                      className="w-8 h-8 bg-surface-container-low comic-btn disabled:opacity-45 font-title cursor-pointer"
                    >
                      -
                    </button>
                    <span className="font-display text-[22px] w-7 text-center tabular-nums">
                      {totalRounds}
                    </span>
                    <button
                      type="button"
                      disabled={totalRounds >= 15}
                      onClick={() => {
                        if (totalRounds < 15) {
                          soundEngine.playTap();
                          setTotalRounds((r) => r + 1);
                        }
                      }}
                      className="w-8 h-8 bg-tertiary comic-btn font-title cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Twist Cards Toggle */}
              <div className="mt-2.5 flex items-center justify-between bg-surface border-2 border-dark-ink rounded-lg px-3 py-1.5">
                <span className="font-label text-[11px] text-on-surface uppercase">
                  Round Twist Cards (2x, Blitz, 2 Kallans)
                </span>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    setModifiersEnabled((m) => !m);
                  }}
                  className={`px-2.5 py-0.5 rounded-sm border-2 border-dark-ink font-stamp text-[11px] cursor-pointer ${
                    modifiersEnabled
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container-low text-on-surface-variant'
                  }`}
                >
                  {modifiersEnabled ? 'ON' : 'OFF'}
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                startRound3D(1, players);
              }}
              className="pointer-events-auto w-full min-h-[56px] bg-primary text-on-primary comic-btn font-display text-[24px] tracking-wider cursor-pointer"
            >
              DEAL 3D CHITS!
            </button>
          </>
        )}

        {phase === 'REVEAL_3D' && (
          <>
            {/* Compact top prompt so the full 3D card is unobstructed */}
            <div className="comic-panel-sm px-3.5 py-2 flex items-center justify-between gap-2 pointer-events-auto">
              <div className="min-w-0">
                <span className="font-display text-[20px] leading-none text-on-surface block truncate">
                  {currentRevealPlayer.name}
                </span>
                <span className="font-body text-[12px] text-on-surface-variant block">
                  {!identityUnlocked
                    ? 'Pass the phone to this player'
                    : 'Hold the 3D card to peek!'}
                </span>
              </div>
              <span className="font-stamp text-stamp-sm bg-surface-container border border-dark-ink px-2 py-0.5 rounded-sm shrink-0 tabular-nums">
                {revealIdx + 1}/{players.length}
              </span>
            </div>

            {roundModifier && showModifierBanner && (
              <button
                type="button"
                onClick={() => setShowModifierBanner(false)}
                className="bg-secondary text-on-secondary border-2 border-dark-ink rounded-lg px-3 py-1 text-center font-label text-[11px] shadow-[2px_2px_0_#292820] pointer-events-auto cursor-pointer"
              >
                <strong>{roundModifier.title}:</strong> {roundModifier.description}
              </button>
            )}

            <div className="flex flex-col gap-2.5 pointer-events-auto">
              {identityUnlocked && cardFlipped && currentRevealClue && (
                <div className="bg-primary text-on-primary border-2 border-dark-ink rounded-lg px-3 py-1.5 text-center font-body text-[12px] shadow-[2px_2px_0_#292820]">
                  <strong>Whispered Tip:</strong> {currentRevealClue}
                </div>
              )}
              {!identityUnlocked ? (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    setIdentityUnlocked(true);
                  }}
                  className="w-full min-h-[52px] bg-tertiary text-on-tertiary comic-btn font-display text-[20px] tracking-wide cursor-pointer"
                >
                  I am {currentRevealPlayer.name} • Unlock 3D Card
                </button>
              ) : (
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onPointerDown={() => onToggleCardRef.current(true)}
                    onPointerUp={() => onToggleCardRef.current(false)}
                    onPointerLeave={() => onToggleCardRef.current(false)}
                    className="min-h-[52px] bg-tertiary text-on-tertiary comic-btn font-label text-label-md uppercase cursor-pointer"
                  >
                    Hold to Flip
                  </button>
                  <button
                    type="button"
                    disabled={!hasPeeked}
                    onClick={() => {
                      soundEngine.playNextPlayer();
                      if (revealIdx >= players.length - 1) {
                        setSecsLeft(effectiveTimerSeconds);
                        setPaused(false);
                        setPhase('INVESTIGATION_3D');
                      } else {
                        setRevealIdx((i) => i + 1);
                        setIdentityUnlocked(false);
                        setCardFlipped(false);
                        setHasPeeked(false);
                      }
                    }}
                    className={`min-h-[52px] font-display text-[20px] tracking-wide ${
                      hasPeeked
                        ? 'bg-primary text-on-primary comic-btn cursor-pointer'
                        : 'bg-surface-container-high text-on-surface-variant border-2 border-outline rounded-xl opacity-60 cursor-not-allowed'
                    }`}
                  >
                    {revealIdx >= players.length - 1 ? 'Hunt!' : 'Next'}
                  </button>
                </div>
              )}
            </div>
          </>
        )}

        {phase === 'INVESTIGATION_3D' && (
          <>
            <div className="comic-panel p-3 flex items-center justify-between gap-2 pointer-events-auto">
              <div className="min-w-0">
                <span className="font-stamp text-stamp-sm text-primary uppercase block">
                  Inspector {activePolice.name}
                </span>
                <p className="font-body text-body-md text-on-surface truncate">
                  Tap a 3D pawn on the table to accuse!
                </p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    setPaused((p) => !p);
                  }}
                  className="w-9 h-9 bg-surface-container comic-btn flex items-center justify-center cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    {paused ? 'play_arrow' : 'pause'}
                  </span>
                </button>
                <span
                  className={`px-2.5 py-1.5 rounded-lg border-2 border-dark-ink font-title text-title-md tabular-nums ${
                    secsLeft <= 10 ? 'bg-secondary text-on-secondary' : 'bg-tertiary text-on-tertiary'
                  }`}
                >
                  {paused ? 'PAUSED' : `${secsLeft}s`}
                </span>
              </div>
            </div>

            {roundModifier && showModifierBanner && (
              <button
                type="button"
                onClick={() => setShowModifierBanner(false)}
                className="bg-tertiary text-on-tertiary border-2 border-dark-ink rounded-lg px-3 py-1 flex items-center justify-between gap-2 shadow-[2px_2px_0_#292820] pointer-events-auto text-left cursor-pointer"
              >
                <span className="font-body text-[11px] truncate">
                  <strong>{roundModifier.title}:</strong> {roundModifier.description}
                </span>
                <span className="font-stamp text-[10px] bg-secondary text-white border border-dark-ink px-1.5 rounded-sm shrink-0">
                  {roundModifier.badge}
                </span>
              </button>
            )}

            {selectedSuspect && (
              <div className="comic-panel p-3.5 pointer-events-auto flex flex-col gap-2.5">
                <p className="font-title text-title-md text-center text-on-surface">
                  Accuse <strong>{selectedSuspect.name}</strong> as the Kallan?
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playTap();
                      setSelectedSuspectId(null);
                    }}
                    className="min-h-[46px] bg-surface comic-btn font-label text-label-md uppercase cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleAccuse3D}
                    className="min-h-[46px] bg-secondary text-on-secondary comic-btn font-label text-label-md uppercase cursor-pointer"
                  >
                    Accuse!
                  </button>
                </div>
              </div>
            )}
          </>
        )}

        {phase === 'TRANSFER_3D' && transferInfo && (
          <>
            <div className="comic-panel p-4 text-center pointer-events-auto">
              <span className="font-stamp text-stamp-sm bg-secondary text-on-secondary px-3 py-0.5 rounded-sm uppercase">
                Wrong Guess!
              </span>
              <h2 className="font-display text-[26px] text-on-surface mt-2">
                {transferInfo.newPoliceName} is a {transferInfo.newPoliceOriginalRoleName}!
              </h2>
              <p className="font-body text-body-md text-on-surface-variant mt-1">
                Police badge transfers to {transferInfo.newPoliceName}.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                setSecsLeft(effectiveTimerSeconds);
                setPhase('INVESTIGATION_3D');
              }}
              className="pointer-events-auto w-full min-h-[54px] bg-primary text-on-primary comic-btn font-display text-[22px] tracking-wider cursor-pointer"
            >
              CONTINUE 3D CHASE
            </button>
          </>
        )}

        {phase === 'VICTORY_3D' && roundOutcome && (
          <>
            <div className="comic-panel-sm px-3.5 py-2 flex items-center justify-between gap-2 pointer-events-auto">
              <div className="min-w-0">
                <span
                  className={`font-stamp text-[10px] px-2 py-0.5 rounded-sm uppercase border border-dark-ink inline-block ${
                    roundOutcome.type === 'police_victory'
                      ? 'bg-primary text-on-primary'
                      : 'bg-secondary text-on-secondary'
                  }`}
                >
                  {roundOutcome.type === 'police_victory' ? 'Kallan Busted!' : 'Kallan Escaped!'}
                </span>
                <h2 className="font-display text-[20px] leading-tight text-on-surface truncate mt-0.5">
                  {roundOutcome.type === 'police_victory'
                    ? `${roundOutcome.winnerName} Wins!`
                    : `${roundOutcome.kallanName} Escaped!`}
                </h2>
              </div>
              <span className="font-label text-label-md bg-tertiary text-on-tertiary border-2 border-dark-ink px-2.5 py-1 rounded-sm shrink-0 tabular-nums">
                +{roundOutcome.winnerPointsEarned.toLocaleString()} pts
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                if (currentRound >= totalRounds) {
                  soundEngine.playFinalVictory();
                  setPhase('FINAL_3D');
                } else {
                  startRound3D(currentRound + 1, players);
                }
              }}
              className="pointer-events-auto w-full min-h-[54px] bg-tertiary text-on-tertiary comic-btn font-display text-[22px] tracking-wider cursor-pointer"
            >
              {currentRound >= totalRounds ? 'VIEW 3D PODIUM' : `NEXT ROUND (${currentRound + 1})`}
            </button>
          </>
        )}

        {phase === 'FINAL_3D' && (
          <>
            <div className="comic-panel-sm px-3.5 py-2 flex items-center justify-between gap-2 pointer-events-auto">
              <div className="min-w-0">
                <span className="font-stamp text-[10px] bg-tertiary text-on-tertiary border border-dark-ink px-2 py-0.5 rounded-sm uppercase inline-block">
                  3D Champion
                </span>
                <h2 className="font-display text-[20px] leading-tight text-on-surface truncate mt-0.5">
                  {sortedPlayers[0]?.name}
                </h2>
              </div>
              <span className="font-label text-label-md bg-primary text-on-primary border-2 border-dark-ink px-2.5 py-1 rounded-sm shrink-0 tabular-nums">
                {sortedPlayers[0]?.totalScore.toLocaleString()} pts
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pointer-events-auto">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  const reset = players.map((p) => ({
                    ...p,
                    totalScore: 0,
                    lastRoundDelta: 0,
                    lastRoundNote: '',
                  }));
                  setPlayers(reset);
                  startRound3D(1, reset);
                }}
                className="min-h-[52px] bg-primary text-on-primary comic-btn font-display text-[20px] cursor-pointer"
              >
                REMATCH 3D
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  onExitTo2D();
                }}
                className="min-h-[52px] bg-surface-container-low text-on-surface comic-btn font-label text-label-md uppercase cursor-pointer"
              >
                2D Menu
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default KallanPolice3D;
