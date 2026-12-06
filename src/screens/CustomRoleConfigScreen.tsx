import React, { useState } from 'react';
import { GameImage } from '../components/GameImage';
import {
  CITIZEN_ROLE_PRESETS,
  CitizenRolePreset,
  getRoleImage,
} from '../constants/assets';
import { KallanScoringMode, RoleColor, RoleConfig } from '../types/game';
import { soundEngine } from '../utils/audio';

interface CustomRoleConfigScreenProps {
  roles: RoleConfig[];
  playerCount: number;
  onSaveRoles: (roles: RoleConfig[]) => void;
  onBack: () => void;
}

const COLOR_OPTIONS: { value: RoleColor; label: string; bgClass: string }[] = [
  { value: 'forest', label: 'Forest Green', bgClass: 'bg-primary' },
  { value: 'terracotta', label: 'Terracotta', bgClass: 'bg-secondary' },
  { value: 'mustard', label: 'Mustard', bgClass: 'bg-tertiary' },
];

export const CustomRoleConfigScreen: React.FC<CustomRoleConfigScreenProps> = ({
  roles,
  playerCount,
  onSaveRoles,
  onBack,
}) => {
  const [draftRoles, setDraftRoles] = useState<RoleConfig[]>(() =>
    roles.map((r) => ({ ...r }))
  );
  const [showPresetPicker, setShowPresetPicker] = useState(false);

  const coreRoles = draftRoles.filter(
    (r) => r.type === 'police' || r.type === 'kallan'
  );
  const baseCitizenRole = draftRoles.find((r) => r.type === 'citizen');
  const citizenVariants = draftRoles.filter((r) => r.type === 'custom');

  const availableCitizenSeats = Math.max(1, playerCount - 2);
  const assignedVariantSeats = citizenVariants.reduce(
    (sum, r) => sum + Math.max(1, r.count ?? 1),
    0
  );
  const remainingBaseCitizenSeats = Math.max(
    0,
    availableCitizenSeats - assignedVariantSeats
  );

  const updateRole = (id: string, patch: Partial<RoleConfig>) => {
    setDraftRoles((prev) =>
      prev.map((r) => (r.id === id ? { ...r, ...patch } : r))
    );
  };

  const adjustPoints = (id: string, delta: number) => {
    soundEngine.playTap();
    setDraftRoles((prev) =>
      prev.map((r) => {
        if (r.id !== id) return r;
        const nextPts = Math.min(5000, Math.max(0, r.points + delta));
        return { ...r, points: nextPts };
      })
    );
  };

  const handlePointsInput = (id: string, raw: string) => {
    const digits = raw.replace(/[^0-9]/g, '');
    const parsed = digits === '' ? 0 : Math.min(5000, parseInt(digits, 10));
    updateRole(id, { points: parsed });
  };

  const adjustVariantCount = (id: string, delta: number) => {
    soundEngine.playTap();
    setDraftRoles((prev) =>
      prev.map((r) => {
        if (r.id !== id) return r;
        const curr = Math.max(1, r.count ?? 1);
        const next = Math.min(8, Math.max(1, curr + delta));
        return { ...r, count: next };
      })
    );
  };

  const handleKallanModeChange = (role: RoleConfig, mode: KallanScoringMode) => {
    soundEngine.playTap();
    if (mode === 'fixed' && role.points === 0) {
      updateRole(role.id, { scoringMode: mode, points: 1500 });
    } else if (mode === 'steal_all' && role.scoringMode === 'fixed') {
      updateRole(role.id, { scoringMode: mode, points: 0 });
    } else {
      updateRole(role.id, { scoringMode: mode });
    }
  };

  const handleAddPresetCitizen = (preset: CitizenRolePreset) => {
    soundEngine.playTap();
    const existing = draftRoles.find(
      (r) => r.type === 'custom' && r.name.toLowerCase() === preset.name.toLowerCase()
    );
    if (existing) {
      adjustVariantCount(existing.id, 1);
      setShowPresetPicker(false);
      return;
    }

    const newRole: RoleConfig = {
      id: `role-citizen-${preset.presetId}-${Date.now()}`,
      type: 'custom',
      name: preset.name,
      points: preset.points,
      color: preset.color,
      required: false,
      count: 1,
      icon: preset.icon,
      description: preset.description,
    };
    setDraftRoles((prev) => [...prev, newRole]);
    setShowPresetPicker(false);
  };

  const handleAddBlankCitizenVariant = () => {
    soundEngine.playTap();
    const customNum = citizenVariants.length + 1;
    const newRole: RoleConfig = {
      id: `role-custom-${Date.now()}`,
      type: 'custom',
      name: `Special Citizen ${customNum}`,
      points: 700,
      color: 'mustard',
      required: false,
      count: 1,
      icon: 'badge',
      description: 'Custom villager role. Survive the round to earn your custom points!',
    };
    setDraftRoles((prev) => [...prev, newRole]);
    setShowPresetPicker(false);
  };

  const handleRemoveCitizenVariant = (id: string) => {
    soundEngine.playTap();
    setDraftRoles((prev) => prev.filter((r) => r.id !== id));
  };

  const handleSave = () => {
    soundEngine.playTap();
    const sanitized = draftRoles.map((r, idx) => ({
      ...r,
      name:
        r.name.trim() ||
        (r.type === 'police'
          ? 'Police'
          : r.type === 'kallan'
            ? 'Kallan'
            : r.type === 'citizen'
              ? 'Citizen'
              : `Citizen Type ${idx + 1}`),
      description:
        r.description.trim() ||
        'Stay calm and help or mislead the Police!',
    }));
    onSaveRoles(sanitized);
  };

  return (
    <div className="min-h-screen w-full max-w-[430px] mx-auto bg-surface flex flex-col relative border-x border-outline-variant">
      {/* Header */}
      <header className="px-page-margin pt-5 pb-3 flex items-center gap-3 border-b border-outline-variant">
        <button
          type="button"
          onClick={() => {
            soundEngine.playTap();
            onBack();
          }}
          aria-label="Back to Player Setup"
          className="w-11 h-11 shrink-0 bg-surface-container-low text-on-surface border-2 border-dark-ink rounded-DEFAULT shadow-[0_2px_0_#302D26] active:translate-y-[1px] active:shadow-none inline-flex items-center justify-center cursor-pointer"
        >
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
            arrow_back
          </span>
        </button>
        <div>
          <h1 className="font-headline text-headline-lg-mobile text-on-surface uppercase leading-none">
            Customise Roles
          </h1>
          <p className="font-body text-body-md text-on-surface-variant mt-0.5">
            Points, colours &amp; Citizen role types
          </p>
        </div>
      </header>

      {/* Scrollable Role Cards */}
      <main className="flex-1 overflow-y-auto px-page-margin py-4 pb-28 flex flex-col gap-5">
        {/* CORE ROLES SECTION */}
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-title text-title-md text-on-surface uppercase tracking-wide">
              Core Roles
            </h2>
            <span className="font-label text-label-sm text-on-surface-variant">
              1 Police · 1 Kallan
            </span>
          </div>

          {coreRoles.map((role) => {
            const isKallan = role.type === 'kallan';
            const kallanMode: KallanScoringMode = role.scoringMode ?? 'steal_all';

            return (
              <article
                key={role.id}
                className="bg-surface-container-low border-2 border-dark-ink rounded-lg p-4 shadow-[0_3px_0_#302D26] flex flex-col gap-3"
              >
                <div className="flex items-center gap-3">
                  <GameImage
                    src={getRoleImage(role.type)}
                    alt={`${role.name} character`}
                    className="w-14 h-14 rounded-md border-2 border-dark-ink object-cover shrink-0"
                    fallbackIcon="theater_comedy"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="font-stamp text-stamp-sm text-on-surface-variant uppercase block">
                      Core Role • Required
                    </span>
                    <input
                      type="text"
                      value={role.name}
                      maxLength={20}
                      onChange={(e) => updateRole(role.id, { name: e.target.value })}
                      aria-label={`${role.name} role name`}
                      className="w-full bg-surface border border-dark-ink rounded-sm px-2.5 py-1.5 font-title text-title-md text-on-surface mt-1 focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>

                {/* Kallan Scoring Mode Switch */}
                {isKallan && (
                  <div className="flex flex-col gap-1.5 pt-2 border-t border-outline-variant">
                    <span className="font-label text-label-sm text-on-surface-variant uppercase">
                      Escape Scoring Rule
                    </span>
                    <div className="grid grid-cols-2 gap-1.5 p-1 bg-surface border border-dark-ink rounded-md">
                      <button
                        type="button"
                        onClick={() => handleKallanModeChange(role, 'steal_all')}
                        aria-pressed={kallanMode === 'steal_all'}
                        className={`min-h-[36px] rounded-sm font-label text-label-md transition-colors cursor-pointer ${
                          kallanMode === 'steal_all'
                            ? 'bg-secondary text-on-secondary'
                            : 'text-on-surface-variant hover:text-on-surface'
                        }`}
                      >
                        Steal All + Bonus
                      </button>
                      <button
                        type="button"
                        onClick={() => handleKallanModeChange(role, 'fixed')}
                        aria-pressed={kallanMode === 'fixed'}
                        className={`min-h-[36px] rounded-sm font-label text-label-md transition-colors cursor-pointer ${
                          kallanMode === 'fixed'
                            ? 'bg-secondary text-on-secondary'
                            : 'text-on-surface-variant hover:text-on-surface'
                        }`}
                      >
                        Fixed Points
                      </button>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between gap-3 pt-2 border-t border-outline-variant">
                  <div>
                    <span className="font-label text-label-sm text-on-surface-variant uppercase block">
                      {isKallan
                        ? kallanMode === 'fixed'
                          ? 'Escape Points'
                          : 'Extra Escape Bonus'
                        : 'Catch Points'}
                    </span>
                    <div className="flex items-center gap-1.5 mt-1">
                      <button
                        type="button"
                        onClick={() => adjustPoints(role.id, -50)}
                        disabled={role.points <= 0}
                        aria-label={`Decrease ${role.name} points`}
                        className="w-10 h-10 bg-surface border-2 border-dark-ink rounded-sm flex items-center justify-center font-title text-title-md active:translate-y-[1px] disabled:opacity-45 cursor-pointer"
                      >
                        −
                      </button>
                      <input
                        type="text"
                        inputMode="numeric"
                        value={role.points}
                        onChange={(e) => handlePointsInput(role.id, e.target.value)}
                        aria-label={`${role.name} points`}
                        className="w-16 h-10 bg-surface border border-dark-ink rounded-sm font-title text-title-md text-on-surface tabular-nums text-center focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                      <button
                        type="button"
                        onClick={() => adjustPoints(role.id, 50)}
                        disabled={role.points >= 5000}
                        aria-label={`Increase ${role.name} points`}
                        className="w-10 h-10 bg-surface border-2 border-dark-ink rounded-sm flex items-center justify-center font-title text-title-md active:translate-y-[1px] disabled:opacity-45 cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="font-label text-label-sm text-on-surface-variant uppercase block">
                      Card Colour
                    </span>
                    <div className="flex items-center gap-1.5 mt-2 justify-end">
                      {COLOR_OPTIONS.map((opt) => {
                        const active = role.color === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => {
                              soundEngine.playTap();
                              updateRole(role.id, { color: opt.value });
                            }}
                            aria-label={opt.label}
                            aria-pressed={active}
                            className={`w-7 h-7 rounded-full ${opt.bgClass} border-2 border-dark-ink cursor-pointer ${
                              active ? 'ring-2 ring-dark-ink ring-offset-1' : ''
                            }`}
                          />
                        );
                      })}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </section>

        {/* CITIZEN ROLES SECTION */}
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-title text-title-md text-on-surface uppercase tracking-wide">
              Citizen Roles
            </h2>
            <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
              {availableCitizenSeats} seats for {playerCount} players
            </span>
          </div>

          {assignedVariantSeats > availableCitizenSeats && (
            <div className="bg-tertiary-container border-2 border-dark-ink rounded-md p-3 flex items-start gap-2 text-on-tertiary-container">
              <span className="material-symbols-outlined text-[18px] shrink-0 mt-0.5" aria-hidden="true">
                info
              </span>
              <p className="font-body text-body-md">
                You configured {assignedVariantSeats} special Citizen cards, but only{' '}
                {availableCitizenSeats} Citizen seats exist for {playerCount} players. Add more
                players or lower counts to deal all of them.
              </p>
            </div>
          )}

          {/* Base Citizen Card */}
          {baseCitizenRole && (
            <article className="bg-surface-container-low border-2 border-dark-ink rounded-lg p-4 shadow-[0_3px_0_#302D26] flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <GameImage
                  src={getRoleImage('citizen')}
                  alt={`${baseCitizenRole.name} character`}
                  className="w-14 h-14 rounded-md border-2 border-dark-ink object-cover shrink-0"
                  fallbackIcon="person"
                />
                <div className="flex-1 min-w-0">
                  <span className="font-stamp text-stamp-sm text-on-surface-variant uppercase block tabular-nums">
                    Default Citizen • Fills {remainingBaseCitizenSeats}{' '}
                    {remainingBaseCitizenSeats === 1 ? 'seat' : 'seats'}
                  </span>
                  <input
                    type="text"
                    value={baseCitizenRole.name}
                    maxLength={20}
                    onChange={(e) =>
                      updateRole(baseCitizenRole.id, { name: e.target.value })
                    }
                    aria-label="Citizen role name"
                    className="w-full bg-surface border border-dark-ink rounded-sm px-2.5 py-1.5 font-title text-title-md text-on-surface mt-1 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-2 border-t border-outline-variant">
                <div>
                  <span className="font-label text-label-sm text-on-surface-variant uppercase block">
                    Survival Points
                  </span>
                  <div className="flex items-center gap-1.5 mt-1">
                    <button
                      type="button"
                      onClick={() => adjustPoints(baseCitizenRole.id, -50)}
                      disabled={baseCitizenRole.points <= 0}
                      aria-label="Decrease Citizen points"
                      className="w-10 h-10 bg-surface border-2 border-dark-ink rounded-sm flex items-center justify-center font-title text-title-md active:translate-y-[1px] disabled:opacity-45 cursor-pointer"
                    >
                      −
                    </button>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={baseCitizenRole.points}
                      onChange={(e) =>
                        handlePointsInput(baseCitizenRole.id, e.target.value)
                      }
                      aria-label="Citizen points"
                      className="w-16 h-10 bg-surface border border-dark-ink rounded-sm font-title text-title-md text-on-surface tabular-nums text-center focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <button
                      type="button"
                      onClick={() => adjustPoints(baseCitizenRole.id, 50)}
                      disabled={baseCitizenRole.points >= 5000}
                      aria-label="Increase Citizen points"
                      className="w-10 h-10 bg-surface border-2 border-dark-ink rounded-sm flex items-center justify-center font-title text-title-md active:translate-y-[1px] disabled:opacity-45 cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="font-label text-label-sm text-on-surface-variant uppercase block">
                    Card Colour
                  </span>
                  <div className="flex items-center gap-1.5 mt-2 justify-end">
                    {COLOR_OPTIONS.map((opt) => {
                      const active = baseCitizenRole.color === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => {
                            soundEngine.playTap();
                            updateRole(baseCitizenRole.id, { color: opt.value });
                          }}
                          aria-label={opt.label}
                          aria-pressed={active}
                          className={`w-7 h-7 rounded-full ${opt.bgClass} border-2 border-dark-ink cursor-pointer ${
                            active ? 'ring-2 ring-dark-ink ring-offset-1' : ''
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            </article>
          )}

          {/* Added Special Citizen Role Variants */}
          {citizenVariants.map((role) => (
            <article
              key={role.id}
              className="bg-surface-container-low border-2 border-dark-ink rounded-lg p-4 shadow-[0_3px_0_#302D26] flex flex-col gap-3"
            >
              <div className="flex items-start gap-3">
                <div className="w-14 h-14 rounded-md border-2 border-dark-ink bg-tertiary-container text-on-tertiary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[28px]" aria-hidden="true">
                    {role.icon || 'badge'}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-stamp text-stamp-sm text-on-surface-variant uppercase block">
                      Citizen Variant
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRemoveCitizenVariant(role.id)}
                      aria-label={`Remove ${role.name}`}
                      className="font-label text-label-sm text-error uppercase hover:underline cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                  <input
                    type="text"
                    value={role.name}
                    maxLength={22}
                    onChange={(e) => updateRole(role.id, { name: e.target.value })}
                    aria-label={`${role.name} role name`}
                    className="w-full bg-surface border border-dark-ink rounded-sm px-2.5 py-1.5 font-title text-title-md text-on-surface mt-1 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              {/* Editable Role Rule / Flavour */}
              <div>
                <label
                  htmlFor={`desc-${role.id}`}
                  className="font-label text-label-sm text-on-surface-variant uppercase block mb-1"
                >
                  Role Note (shown on secret card)
                </label>
                <input
                  id={`desc-${role.id}`}
                  type="text"
                  value={role.description}
                  maxLength={90}
                  onChange={(e) =>
                    updateRole(role.id, { description: e.target.value })
                  }
                  className="w-full bg-surface border border-dark-ink rounded-sm px-2.5 py-1.5 font-body text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* Points + Deck Count + Colour */}
              <div className="flex flex-wrap items-end justify-between gap-3 pt-2 border-t border-outline-variant">
                <div>
                  <span className="font-label text-label-sm text-on-surface-variant uppercase block">
                    Survival Points
                  </span>
                  <div className="flex items-center gap-1.5 mt-1">
                    <button
                      type="button"
                      onClick={() => adjustPoints(role.id, -50)}
                      disabled={role.points <= 0}
                      aria-label={`Decrease ${role.name} points`}
                      className="w-10 h-10 bg-surface border-2 border-dark-ink rounded-sm flex items-center justify-center font-title text-title-md active:translate-y-[1px] disabled:opacity-45 cursor-pointer"
                    >
                      −
                    </button>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={role.points}
                      onChange={(e) => handlePointsInput(role.id, e.target.value)}
                      aria-label={`${role.name} points`}
                      className="w-16 h-10 bg-surface border border-dark-ink rounded-sm font-title text-title-md text-on-surface tabular-nums text-center focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <button
                      type="button"
                      onClick={() => adjustPoints(role.id, 50)}
                      disabled={role.points >= 5000}
                      aria-label={`Increase ${role.name} points`}
                      className="w-10 h-10 bg-surface border-2 border-dark-ink rounded-sm flex items-center justify-center font-title text-title-md active:translate-y-[1px] disabled:opacity-45 cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div>
                  <span className="font-label text-label-sm text-on-surface-variant uppercase block">
                    Cards in Deck
                  </span>
                  <div className="flex items-center gap-1.5 mt-1">
                    <button
                      type="button"
                      onClick={() => adjustVariantCount(role.id, -1)}
                      disabled={(role.count ?? 1) <= 1}
                      aria-label={`Decrease ${role.name} count`}
                      className="w-10 h-10 bg-surface border-2 border-dark-ink rounded-sm flex items-center justify-center font-title text-title-md active:translate-y-[1px] disabled:opacity-45 cursor-pointer"
                    >
                      −
                    </button>
                    <span className="font-title text-title-md text-on-surface tabular-nums w-7 text-center">
                      {role.count ?? 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => adjustVariantCount(role.id, 1)}
                      disabled={(role.count ?? 1) >= 8}
                      aria-label={`Increase ${role.name} count`}
                      className="w-10 h-10 bg-surface border-2 border-dark-ink rounded-sm flex items-center justify-center font-title text-title-md active:translate-y-[1px] disabled:opacity-45 cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="w-full flex items-center justify-between pt-2 border-t border-outline-variant/60">
                  <span className="font-label text-label-sm text-on-surface-variant uppercase">
                    Card Colour
                  </span>
                  <div className="flex items-center gap-1.5">
                    {COLOR_OPTIONS.map((opt) => {
                      const active = role.color === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => {
                            soundEngine.playTap();
                            updateRole(role.id, { color: opt.value });
                          }}
                          aria-label={opt.label}
                          aria-pressed={active}
                          className={`w-7 h-7 rounded-full ${opt.bgClass} border-2 border-dark-ink cursor-pointer ${
                            active ? 'ring-2 ring-dark-ink ring-offset-1' : ''
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            </article>
          ))}

          {/* Add Citizen Role Type Trigger & Preset Drawer */}
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              setShowPresetPicker((prev) => !prev);
            }}
            aria-expanded={showPresetPicker}
            className="w-full min-h-[48px] px-4 py-2.5 bg-tertiary text-on-tertiary border-2 border-dark-ink rounded-md shadow-[0_3px_0_#302D26] active:translate-y-[2px] active:shadow-[0_1px_0_#302D26] inline-flex items-center justify-center gap-2 font-label text-label-lg uppercase cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              {showPresetPicker ? 'expand_less' : 'add_circle'}
            </span>
            <span>Add Citizen Role Type</span>
          </button>

          {showPresetPicker && (
            <div className="bg-surface-container-low border-2 border-dark-ink rounded-xl p-4 shadow-[0_3px_0_#302D26] flex flex-col gap-3 animate-surface-enter">
              <div>
                <span className="font-stamp text-stamp-sm text-on-surface-variant uppercase block">
                  Kerala Village Citizen Types
                </span>
                <p className="font-body text-body-md text-on-surface-variant">
                  Pick a preset citizen role or create your own custom type.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {CITIZEN_ROLE_PRESETS.map((preset) => {
                  const alreadyAdded = citizenVariants.some(
                    (r) => r.name.toLowerCase() === preset.name.toLowerCase()
                  );
                  return (
                    <button
                      key={preset.presetId}
                      type="button"
                      onClick={() => handleAddPresetCitizen(preset)}
                      className="bg-surface border-2 border-dark-ink rounded-md p-2.5 text-left shadow-[0_2px_0_#302D26] active:translate-y-[1px] flex flex-col gap-1 cursor-pointer hover:bg-tertiary-container/40 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className="material-symbols-outlined text-[20px] text-primary"
                          aria-hidden="true"
                        >
                          {preset.icon}
                        </span>
                        <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                          {preset.points} pts
                        </span>
                      </div>
                      <span className="font-title text-title-md text-on-surface block truncate">
                        {preset.name}
                      </span>
                      <span className="font-label text-[11px] text-primary">
                        {alreadyAdded ? '+ Add another' : '+ Add role'}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleAddBlankCitizenVariant}
                className="w-full min-h-[44px] bg-surface border-2 border-dashed border-dark-ink rounded-md px-3 py-2 flex items-center justify-center gap-1.5 font-label text-label-md text-on-surface uppercase cursor-pointer hover:bg-surface-container"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  edit_note
                </span>
                <span>Create Custom Citizen Role</span>
              </button>
            </div>
          )}
        </section>
      </main>

      {/* Bottom Fixed CTA */}
      <footer className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-surface border-t-2 border-dark-ink px-page-margin py-3.5 z-20">
        <button
          type="button"
          onClick={handleSave}
          className="w-full min-h-[52px] px-6 py-3 bg-primary text-on-primary border-2 border-dark-ink rounded-md shadow-[0_4px_0_#302D26] active:translate-y-[2px] active:shadow-[0_2px_0_#302D26] inline-flex items-center justify-center gap-2 font-label text-label-lg uppercase tracking-wider cursor-pointer"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            check
          </span>
          <span>Save Roles</span>
        </button>
      </footer>
    </div>
  );
};
