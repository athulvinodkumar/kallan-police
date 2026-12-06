import React, { useState } from 'react';
import { IndieHeader, IndieShell } from '../components/IndieUI';
import { GameSettings } from '../types/game';
import { soundEngine } from '../utils/audio';

interface SettingsScreenProps {
  settings: GameSettings;
  onUpdateSettings: (next: GameSettings) => void;
  onResetDefaults: () => void;
  onOpenHowToPlay: () => void;
  onBack: () => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  settings,
  onUpdateSettings,
  onResetDefaults,
  onOpenHowToPlay,
  onBack,
}) => {
  const [resetMessageVisible, setResetMessageVisible] = useState(false);

  const toggleSwitch = (
    key: 'musicEnabled' | 'sfxEnabled' | 'animationsEnabled' | 'malayalamLabels'
  ) => {
    soundEngine.playTap();
    onUpdateSettings({
      ...settings,
      [key]: !settings[key],
    });
  };

  const handleReset = () => {
    soundEngine.playTap();
    onResetDefaults();
    setResetMessageVisible(true);
    window.setTimeout(() => setResetMessageVisible(false), 2500);
  };

  return (
    <IndieShell variant="sky">
      <IndieHeader
        title="Settings"
        subtitle="Audio, motion & rules"
        onBack={() => {
          soundEngine.playTap();
          onBack();
        }}
        backLabel="Back to Main Menu"
      />

      {/* Settings Controls */}
      <main className="flex-1 px-page-margin py-4 flex flex-col gap-4">
        {/* Audio Toggles & Sliders */}
        <section className="indie-card p-4 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="font-title text-title-md text-on-surface block">
                Background Music
              </span>
              <span className="font-body text-body-md text-on-surface-variant block">
                Kerala folk instrumental
              </span>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={settings.musicEnabled}
              aria-label="Background Music"
              onClick={() => toggleSwitch('musicEnabled')}
              className={`w-14 h-8 rounded-full border-2 border-dark-ink p-0.5 flex items-center transition-colors cursor-pointer ${
                settings.musicEnabled
                  ? 'bg-primary justify-end'
                  : 'bg-surface-container-high justify-start'
              }`}
            >
              <span className="w-6 h-6 rounded-full bg-surface-container-low border-2 border-dark-ink block" />
            </button>
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <label
                htmlFor="musicVol"
                className="font-label text-label-md text-on-surface-variant"
              >
                Music Volume
              </label>
              <span className="font-label text-label-md text-on-surface tabular-nums">
                {settings.musicVolume}%
              </span>
            </div>
            <input
              id="musicVol"
              type="range"
              min={0}
              max={100}
              value={settings.musicVolume}
              disabled={!settings.musicEnabled}
              onChange={(e) =>
                onUpdateSettings({
                  ...settings,
                  musicVolume: Number(e.target.value),
                })
              }
              className="w-full accent-primary disabled:opacity-50 cursor-pointer"
            />
          </div>

          <hr className="border-outline-variant" />

          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="font-title text-title-md text-on-surface block">
                Sound Effects
              </span>
              <span className="font-body text-body-md text-on-surface-variant block">
                Chenda percussion &amp; timer ticks
              </span>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={settings.sfxEnabled}
              aria-label="Sound Effects"
              onClick={() => toggleSwitch('sfxEnabled')}
              className={`w-14 h-8 rounded-full border-2 border-dark-ink p-0.5 flex items-center transition-colors cursor-pointer ${
                settings.sfxEnabled
                  ? 'bg-primary justify-end'
                  : 'bg-surface-container-high justify-start'
              }`}
            >
              <span className="w-6 h-6 rounded-full bg-surface-container-low border-2 border-dark-ink block" />
            </button>
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <label
                htmlFor="sfxVol"
                className="font-label text-label-md text-on-surface-variant"
              >
                SFX Volume
              </label>
              <span className="font-label text-label-md text-on-surface tabular-nums">
                {settings.sfxVolume}%
              </span>
            </div>
            <input
              id="sfxVol"
              type="range"
              min={0}
              max={100}
              value={settings.sfxVolume}
              disabled={!settings.sfxEnabled}
              onChange={(e) =>
                onUpdateSettings({
                  ...settings,
                  sfxVolume: Number(e.target.value),
                })
              }
              className="w-full accent-primary disabled:opacity-50 cursor-pointer"
            />
          </div>
        </section>

        {/* Animation & Language Toggles */}
        <section className="indie-card p-4 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="font-title text-title-md text-on-surface block">
                Card &amp; Screen Animations
              </span>
              <span className="font-body text-body-md text-on-surface-variant block">
                Spring physics &amp; celebration effects
              </span>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={settings.animationsEnabled}
              aria-label="Animations"
              onClick={() => toggleSwitch('animationsEnabled')}
              className={`w-14 h-8 shrink-0 rounded-full border-2 border-dark-ink p-0.5 flex items-center transition-colors cursor-pointer ${
                settings.animationsEnabled
                  ? 'bg-primary justify-end'
                  : 'bg-surface-container-high justify-start'
              }`}
            >
              <span className="w-6 h-6 rounded-full bg-surface-container-low border-2 border-dark-ink block" />
            </button>
          </div>

          <hr className="border-outline-variant" />

          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="font-title text-title-md text-on-surface block">
                Malayalam Script Accents
              </span>
              <span className="font-body text-body-md text-on-surface-variant block">
                Show <span className="font-malayalam">കള്ളനും പോലീസും</span> labels
              </span>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={settings.malayalamLabels}
              aria-label="Malayalam Script Accents"
              onClick={() => toggleSwitch('malayalamLabels')}
              className={`w-14 h-8 shrink-0 rounded-full border-2 border-dark-ink p-0.5 flex items-center transition-colors cursor-pointer ${
                settings.malayalamLabels
                  ? 'bg-primary justify-end'
                  : 'bg-surface-container-high justify-start'
              }`}
            >
              <span className="w-6 h-6 rounded-full bg-surface-container-low border-2 border-dark-ink block" />
            </button>
          </div>
        </section>

        {/* How to Play & Reset */}
        <div className="flex flex-col gap-3 mt-1">
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              onOpenHowToPlay();
            }}
            className="w-full min-h-[48px] px-4 bg-surface-container-low indie-btn flex items-center justify-between cursor-pointer"
          >
            <span className="font-title text-title-md text-on-surface">
              How to Play
            </span>
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              menu_book
            </span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="w-full min-h-[48px] px-4 bg-error-container text-on-error-container indie-btn flex items-center justify-center gap-2 font-label text-label-lg uppercase cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              restart_alt
            </span>
            <span>Reset Game Settings</span>
          </button>

          {resetMessageVisible && (
            <p className="text-center font-label text-label-md text-primary" role="status">
              Audio, animation, and role defaults restored.
            </p>
          )}
        </div>
      </main>

      {/* Bottom Done Button */}
      <footer className="px-page-margin py-4 border-t-[3px] border-dark-ink bg-surface-container-low">
        <button
          type="button"
          onClick={() => {
            soundEngine.playTap();
            onBack();
          }}
          className="w-full min-h-[54px] px-6 py-3 bg-primary text-on-primary indie-btn inline-flex items-center justify-center font-display text-[19px] tracking-wide cursor-pointer"
        >
          Save &amp; Back
        </button>
      </footer>
    </IndieShell>
  );
};
