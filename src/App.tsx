import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  Check,
  ChevronDown,
  ChevronUp,
  Coffee,
  Feather,
  Globe,
  Heart,
  Music,
  Pause,
  Play,
  Plus,
  RefreshCw,
  SkipForward,
  Sparkles,
  Trash2,
  Watch,
  Wind,
  X,
} from 'lucide-react';
import {
  SUPPORTED_LANGUAGES,
  translations,
  type LanguageCode,
} from './translations';

type PaceMode = 'undecided' | 'recharge' | 'steady';
type WatchSimState = 'calm' | 'brief-spike' | 'sustained-high';
type TrackId = 'meditation' | 'morning' | 'tired' | 'night';
type LetGoPresetId =
  | 'perfection'
  | 'replies'
  | 'compare'
  | 'todo-clear'
  | 'pretend-ok'
  | 'clean-room'
  | 'study-subject'
  | 'read-mood'
  | 'ruminate'
  | 'force-meaning';
type SampleTaskKey = 'sample1' | 'sample2' | 'sample3';
type JustOneMessageKey = '' | 'careDone' | 'taskDone' | 'passed' | 'recharging';
type BreathPhaseKey = 'inhale' | 'hold' | 'exhale';

interface PianoTrackConfig {
  id: TrackId;
  videoId: string;
}

interface LetGoItemConfig {
  id: string;
  presetKey?: LetGoPresetId;
  customLabel?: string;
  savedMinutes: number;
}

interface TaskItem {
  id: string;
  sampleKey?: SampleTaskKey;
  customText?: string;
}

const PIANO_TRACK_CONFIGS: PianoTrackConfig[] = [
  { id: 'meditation', videoId: '69CHixHgMKM' },
  { id: 'morning', videoId: '3BT81y601l0' },
  { id: 'tired', videoId: 'onETb7Pml-A' },
  { id: 'night', videoId: 'iBD2ObBcl7I' },
];

const DEFAULT_LET_GO_PRESETS: LetGoItemConfig[] = [
  { id: 'perfection', presetKey: 'perfection', savedMinutes: 60 },
  { id: 'replies', presetKey: 'replies', savedMinutes: 35 },
  { id: 'compare', presetKey: 'compare', savedMinutes: 50 },
  { id: 'todo-clear', presetKey: 'todo-clear', savedMinutes: 75 },
  { id: 'pretend-ok', presetKey: 'pretend-ok', savedMinutes: 40 },
  { id: 'clean-room', presetKey: 'clean-room', savedMinutes: 40 },
  { id: 'study-subject', presetKey: 'study-subject', savedMinutes: 60 },
  { id: 'read-mood', presetKey: 'read-mood', savedMinutes: 55 },
  { id: 'ruminate', presetKey: 'ruminate', savedMinutes: 50 },
  { id: 'force-meaning', presetKey: 'force-meaning', savedMinutes: 45 },
];

const BATTERY_PRESET_VALUES: Array<15 | 30 | 60 | 90> = [15, 30, 60, 90];
const STORAGE_LANG_KEY = 'sumgyeol_lang';

function isValidLang(value: string | null): value is LanguageCode {
  return (
    value === 'ko' ||
    value === 'en' ||
    value === 'ja' ||
    value === 'zh' ||
    value === 'es' ||
    value === 'fr'
  );
}

function getFormattedDate(locale: string): string {
  try {
    return new Intl.DateTimeFormat(locale, {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date());
  } catch {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}.${m}.${d}`;
  }
}

export default function App() {
  // Language & Initial Onboarding State
  const [lang, setLang] = useState<LanguageCode>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_LANG_KEY);
      if (isValidLang(saved)) return saved;
    } catch {
      // Ignore storage access errors in strict contexts
    }
    return 'ko';
  });
  const [hasChosenLanguage, setHasChosenLanguage] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_LANG_KEY);
      return isValidLang(saved);
    } catch {
      return false;
    }
  });
  const [isLangMenuOpen, setIsLangMenuOpen] = useState<boolean>(false);
  const langMenuRef = useRef<HTMLDivElement | null>(null);

  const t = translations[lang];
  const currentLangOption = useMemo(
    () => SUPPORTED_LANGUAGES.find((l) => l.code === lang) ?? SUPPORTED_LANGUAGES[0],
    [lang]
  );

  // Sync HTML lang & page title dynamically
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.meta.pageTitle;
  }, [lang, t.meta.pageTitle]);

  // Close language dropdown on outside click or Escape
  useEffect(() => {
    if (!isLangMenuOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target as Node)) {
        setIsLangMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsLangMenuOpen(false);
    };
    window.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isLangMenuOpen]);

  const handleSelectLanguage = (nextLang: LanguageCode) => {
    setLang(nextLang);
    setHasChosenLanguage(true);
    setIsLangMenuOpen(false);
    try {
      window.localStorage.setItem(STORAGE_LANG_KEY, nextLang);
    } catch {
      // Ignore storage errors
    }
  };

  // Step 1: Battery & Pace State
  const [battery, setBattery] = useState<number>(35);
  const [paceMode, setPaceMode] = useState<PaceMode>('undecided');

  // Step 2: Gentle Piano BGM Player (Paused by default)
  const [selectedTrackId, setSelectedTrackId] = useState<TrackId>('meditation');
  const [isBgmPlaying, setIsBgmPlaying] = useState<boolean>(false);
  const [hasActivatedPlayer, setHasActivatedPlayer] = useState<boolean>(false);
  const [isBgmDrawerOpen, setIsBgmDrawerOpen] = useState<boolean>(false);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  // Step 3: Optional Smartwatch Heart Rate Sync (OFF by default)
  const [watchConnected, setWatchConnected] = useState<boolean>(false);
  const [watchSimState, setWatchSimState] = useState<WatchSimState>('calm');
  const [watchNoteDismissed, setWatchNoteDismissed] = useState<boolean>(false);
  const [isWatchInfoOpen, setIsWatchInfoOpen] = useState<boolean>(false);
  const [watchMessageIndex, setWatchMessageIndex] = useState<number>(0);

  // Step 4.1: Daily Encouragement Line
  const [lineIndex, setLineIndex] = useState<number>(0);

  // Step 4.2: Not-To-Do List & Letting Go Receipt
  const [selectedLetGoIds, setSelectedLetGoIds] = useState<string[]>([
    'perfection',
    'compare',
  ]);
  const [customLetGoItems, setCustomLetGoItems] = useState<LetGoItemConfig[]>([]);
  const [customLetGoInput, setCustomLetGoInput] = useState<string>('');
  const [receiptSaved, setReceiptSaved] = useState<boolean>(false);
  const [blessingIndex, setBlessingIndex] = useState<number>(0);
  const fireworksCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const fireworksRafRef = useRef<number | null>(null);
  const fireworksTimeoutRef = useRef<number | null>(null);

  // Step 4.3: Just One
  const [tasks, setTasks] = useState<TaskItem[]>([
    { id: 't1', sampleKey: 'sample1' },
    { id: 't2', sampleKey: 'sample2' },
    { id: 't3', sampleKey: 'sample3' },
  ]);
  const [taskInput, setTaskInput] = useState<string>('');
  const [showAllTasks, setShowAllTasks] = useState<boolean>(false);
  const [careActionIndex, setCareActionIndex] = useState<number>(0);
  const [isShowingCareAction, setIsShowingCareAction] = useState<boolean>(false);
  const [completedCount, setCompletedCount] = useState<number>(0);
  const [justOneMessageKey, setJustOneMessageKey] = useState<JustOneMessageKey>('');

  // Gentle Breathing Pause Modal (only opens on explicit user click)
  const [isBreathingOpen, setIsBreathingOpen] = useState<boolean>(false);
  const [breathPhase, setBreathPhase] = useState<BreathPhaseKey>('inhale');

  const activeTrackConfig = useMemo(
    () =>
      PIANO_TRACK_CONFIGS.find((item) => item.id === selectedTrackId) ??
      PIANO_TRACK_CONFIGS[0],
    [selectedTrackId]
  );
  const activeTrackText = t.bgm.tracks[activeTrackConfig.id];

  const isLowEnergy = battery <= 35;

  // Breathing timer only runs while user explicitly opens the breathing space
  useEffect(() => {
    if (!isBreathingOpen) return;
    let step = 0;
    const phases: BreathPhaseKey[] = ['inhale', 'hold', 'exhale'];
    setBreathPhase('inhale');
    const timer = window.setInterval(() => {
      step = (step + 1) % 3;
      setBreathPhase(phases[step]);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [isBreathingOpen]);

  useEffect(() => {
    return () => {
      if (fireworksRafRef.current !== null) {
        window.cancelAnimationFrame(fireworksRafRef.current);
      }
      if (fireworksTimeoutRef.current !== null) {
        window.clearTimeout(fireworksTimeoutRef.current);
      }
    };
  }, []);

  // Battery color & localized expression computation
  const batteryVisual = useMemo(() => {
    if (battery <= 25) {
      return {
        fill: '#E59887',
        statusText: t.battery.levels.lowStatus,
        message: t.battery.levels.lowMessage,
        mood: 'sleepy' as const,
      };
    }
    if (battery <= 55) {
      return {
        fill: '#E3B971',
        statusText: t.battery.levels.midStatus,
        message: t.battery.levels.midMessage,
        mood: 'calm' as const,
      };
    }
    return {
      fill: '#7CA085',
      statusText:
        battery >= 80
          ? t.battery.levels.highStatusPlenty
          : t.battery.levels.highStatusSteady,
      message: t.battery.levels.highMessage,
      mood: 'gentle' as const,
    };
  }, [battery, t.battery.levels]);

  // Heart rate metrics derived from optional watch state
  const watchMetrics = useMemo(() => {
    if (watchSimState === 'brief-spike') {
      return {
        bpm: 124,
        durationText: t.watch.durations.briefSpike,
        sparkPoints: '4,34 24,33 44,32 64,12 84,18 104,31 124,33 144,34',
        strokeColor: '#7CA085',
      };
    }
    if (watchSimState === 'sustained-high') {
      return {
        bpm: 106,
        durationText: t.watch.durations.sustainedHigh,
        sparkPoints: '4,34 24,22 44,17 64,15 84,16 104,14 124,15 144,14',
        strokeColor: '#CE7F6C',
      };
    }
    return {
      bpm: 72,
      durationText: t.watch.durations.calm,
      sparkPoints: '4,30 24,32 44,29 64,31 84,30 104,31 124,29 144,30',
      strokeColor: '#7CA085',
    };
  }, [watchSimState, t.watch.durations]);

  // All available Let-Go items combined
  const allLetGoOptions = useMemo(
    () => [...DEFAULT_LET_GO_PRESETS, ...customLetGoItems],
    [customLetGoItems]
  );

  const getLetGoLabel = (item: LetGoItemConfig): string => {
    if (item.presetKey) return t.receipt.presets[item.presetKey];
    return item.customLabel ?? '';
  };

  const getTaskText = (item: TaskItem): string => {
    if (item.sampleKey) return t.justOne.samples[item.sampleKey];
    return item.customText ?? '';
  };

  const chosenLetGoItems = useMemo(
    () => allLetGoOptions.filter((item) => selectedLetGoIds.includes(item.id)),
    [allLetGoOptions, selectedLetGoIds]
  );

  const totalSavedMinutes = useMemo(
    () => chosenLetGoItems.reduce((acc, item) => acc + item.savedMinutes, 0),
    [chosenLetGoItems]
  );

  // Adaptive visible tasks cap when battery is low or recharge mode selected
  const visibleTasks = useMemo(() => {
    if (paceMode === 'recharge') {
      return tasks.slice(0, 1);
    }
    if (isLowEnergy) {
      return tasks.slice(0, 2);
    }
    return tasks;
  }, [tasks, isLowEnergy, paceMode]);

  const currentCenterTask = visibleTasks[0] ?? null;

  // Toggle BGM playback safely (never autoplays before explicit click)
  const handleToggleBgm = () => {
    if (!hasActivatedPlayer) {
      setHasActivatedPlayer(true);
      setIsBgmPlaying(true);
      setIsBgmDrawerOpen(true);
      return;
    }

    const nextPlaying = !isBgmPlaying;
    setIsBgmPlaying(nextPlaying);

    if (iframeRef.current?.contentWindow) {
      const command = nextPlaying ? 'playVideo' : 'pauseVideo';
      iframeRef.current.contentWindow.postMessage(
        JSON.stringify({ event: 'command', func: command, args: '' }),
        '*'
      );
    }
  };

  const handleSelectTrack = (trackId: TrackId) => {
    setSelectedTrackId(trackId);
    if (!hasActivatedPlayer) {
      setHasActivatedPlayer(true);
    }
    setIsBgmPlaying(true);
  };

  const handleToggleLetGoItem = (id: string) => {
    setReceiptSaved(false);
    setSelectedLetGoIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  const handleAddCustomLetGo = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = customLetGoInput.trim();
    if (!trimmed) return;
    const newItem: LetGoItemConfig = {
      id: `custom-${Date.now()}`,
      customLabel: trimmed,
      savedMinutes: 40,
    };
    setCustomLetGoItems((prev) => [...prev, newItem]);
    setCustomLetGoInput('');
    setReceiptSaved(false);
    setSelectedLetGoIds((prev) =>
      prev.length >= 3 ? [...prev.slice(1), newItem.id] : [...prev, newItem.id]
    );
  };

  const launchSideBlessingFireworks = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const canvas = fireworksCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (fireworksRafRef.current !== null) {
      window.cancelAnimationFrame(fireworksRafRef.current);
      fireworksRafRef.current = null;
    }
    if (fireworksTimeoutRef.current !== null) {
      window.clearTimeout(fireworksTimeoutRef.current);
      fireworksTimeoutRef.current = null;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const palette = [
      '#7CA085',
      '#9E93BD',
      '#E59887',
      '#E3B971',
      '#A8C6AF',
      '#F2C4B6',
    ];

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      alpha: number;
      decay: number;
      rotation: number;
      vRot: number;
      shape: 'ribbon' | 'circle' | 'star';
    }

    const particles: Particle[] = [];

    const spawnBurst = (fromLeft: boolean, count: number) => {
      const originX = fromLeft ? 20 : width - 20;
      const originY = height * (0.64 + Math.random() * 0.14);
      const baseSpeed = Math.max(width * 0.011, 8.5);

      for (let i = 0; i < count; i++) {
        const angle = fromLeft
          ? -Math.PI * (0.14 + Math.random() * 0.28)
          : -Math.PI * (0.58 + Math.random() * 0.28);
        const speed = baseSpeed * (0.65 + Math.random() * 0.85);
        const shapes: Array<'ribbon' | 'circle' | 'star'> = [
          'ribbon',
          'circle',
          'star',
        ];

        particles.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 3.5,
          size: 4 + Math.random() * 5,
          color: palette[Math.floor(Math.random() * palette.length)],
          alpha: 1,
          decay: 0.008 + Math.random() * 0.006,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.16,
          shape: shapes[i % shapes.length],
        });
      }
    };

    spawnBurst(true, 36);
    spawnBurst(false, 36);

    fireworksTimeoutRef.current = window.setTimeout(() => {
      spawnBurst(true, 26);
      spawnBurst(false, 26);
      fireworksTimeoutRef.current = null;
    }, 240);

    const drawStar = (
      context: CanvasRenderingContext2D,
      cx: number,
      cy: number,
      r: number
    ) => {
      context.beginPath();
      for (let i = 0; i < 4; i++) {
        const outerAngle = (i * Math.PI) / 2;
        const innerAngle = outerAngle + Math.PI / 4;
        const ox = cx + Math.cos(outerAngle) * r;
        const oy = cy + Math.sin(outerAngle) * r;
        const ix = cx + Math.cos(innerAngle) * (r * 0.42);
        const iy = cy + Math.sin(innerAngle) * (r * 0.42);
        if (i === 0) context.moveTo(ox, oy);
        else context.lineTo(ox, oy);
        context.lineTo(ix, iy);
      }
      context.closePath();
      context.fill();
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.vx *= 0.985;
        p.vy += 0.24;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vRot;
        p.alpha -= p.decay;

        if (p.alpha <= 0 || p.y > height + 40) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        if (p.shape === 'ribbon') {
          ctx.fillRect(-p.size, -p.size * 0.38, p.size * 2, p.size * 0.76);
        } else if (p.shape === 'star') {
          drawStar(ctx, 0, 0, p.size * 1.15);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.55, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (particles.length > 0) {
        fireworksRafRef.current = window.requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, width, height);
        fireworksRafRef.current = null;
      }
    };

    fireworksRafRef.current = window.requestAnimationFrame(tick);
  };

  const handleSaveReceipt = () => {
    if (chosenLetGoItems.length === 0) return;
    if (receiptSaved) {
      setBlessingIndex((prev) => (prev + 1) % t.receipt.blessings.length);
    } else {
      setBlessingIndex(Math.floor(Math.random() * t.receipt.blessings.length));
      setReceiptSaved(true);
    }
    launchSideBlessingFireworks();
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = taskInput.trim();
    if (!trimmed) return;
    setTasks((prev) => [...prev, { id: `task-${Date.now()}`, customText: trimmed }]);
    setTaskInput('');
    setIsShowingCareAction(false);
    setJustOneMessageKey('');
  };

  const handleCompleteCenterTask = () => {
    if (isShowingCareAction) {
      setIsShowingCareAction(false);
      setCompletedCount((c) => c + 1);
      setJustOneMessageKey('careDone');
      return;
    }
    if (!currentCenterTask) return;
    setTasks((prev) => prev.filter((item) => item.id !== currentCenterTask.id));
    setCompletedCount((c) => c + 1);
    setJustOneMessageKey('taskDone');
  };

  const handlePassCenterTask = () => {
    setCareActionIndex((prev) => (prev + 1) % t.justOne.careActions.length);
    setIsShowingCareAction(true);
    setJustOneMessageKey('passed');
  };

  const handleCycleDevotional = () => {
    setLineIndex((prev) => (prev + 1) % t.warmth.lines.length);
  };

  const handleSelectPace = (mode: PaceMode) => {
    setPaceMode(mode);
    if (mode === 'recharge') {
      setIsShowingCareAction(true);
      setJustOneMessageKey('recharging');
    } else {
      setIsShowingCareAction(false);
      setJustOneMessageKey('');
    }
  };

  const sliderBackground = `linear-gradient(to right, ${batteryVisual.fill} 0%, ${batteryVisual.fill} ${battery}%, #EAE3D5 ${battery}%, #EAE3D5 100%)`;

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2F2A24] pb-28">
      {/* Initial Lightweight Onboarding Language Selection */}
      {!hasChosenLanguage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="onboarding-lang-title"
          className="fixed inset-0 z-50 bg-[#FDFBF7]/95 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div className="w-full max-w-lg bg-white border border-[#EAE2D3] rounded-3xl p-7 sm:p-9 space-y-6 text-center">
            <div className="space-y-2">
              <p className="text-xs text-[#6E665C]">
                숨 고르기 · Take a Breather · ひと息つく
              </p>
              <h1
                id="onboarding-lang-title"
                className="font-display text-2xl sm:text-3xl text-[#2F2A24]"
                style={{ textWrap: 'balance' }}
              >
                {t.onboarding.title}
              </h1>
              <p className="text-sm text-[#6E665C] leading-relaxed">
                {t.onboarding.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {SUPPORTED_LANGUAGES.map((option) => (
                <button
                  key={option.code}
                  type="button"
                  onClick={() => handleSelectLanguage(option.code)}
                  className="min-h-[56px] px-4 py-3 rounded-2xl bg-[#FAF7F0] hover:bg-[#EEF4EF] border border-[#EAE2D3] hover:border-[#6B8B74] transition-colors flex flex-col items-center justify-center gap-0.5 text-[#2F2A24]"
                >
                  <span className="text-sm font-semibold whitespace-nowrap">
                    {option.nativeName}
                  </span>
                  <span className="text-[11px] text-[#6E665C] whitespace-nowrap">
                    {option.englishName}
                  </span>
                </button>
              ))}
            </div>

            <p className="text-xs text-[#6E665C]">{t.onboarding.helper}</p>
          </div>
        </div>
      )}

      {/* Top Bar: Clean 3-zone header + compact language switcher */}
      <header className="sticky top-0 z-30 bg-[#FDFBF7]/90 backdrop-blur-md border-b border-[#EAE2D3]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
          <a
            href="#top"
            className="font-display text-xl sm:text-2xl tracking-tight text-[#2F2A24] whitespace-nowrap shrink-0"
          >
            {t.nav.brand}
          </a>

          <nav
            aria-label={t.nav.ariaLabel}
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#6E665C]"
          >
            <a
              href="#battery"
              className="hover:text-[#2F2A24] transition-colors whitespace-nowrap shrink-0 py-1"
            >
              {t.nav.battery}
            </a>
            <a
              href="#warmth"
              className="hover:text-[#2F2A24] transition-colors whitespace-nowrap shrink-0 py-1"
            >
              {t.nav.warmth}
            </a>
            <a
              href="#just-one"
              className="hover:text-[#2F2A24] transition-colors whitespace-nowrap shrink-0 py-1"
            >
              {t.nav.justOne}
            </a>
            <a
              href="#receipt"
              className="hover:text-[#2F2A24] transition-colors whitespace-nowrap shrink-0 py-1"
            >
              {t.nav.receipt}
            </a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            {/* Persistent Language Switcher */}
            <div className="relative" ref={langMenuRef}>
              <button
                type="button"
                aria-haspopup="listbox"
                aria-expanded={isLangMenuOpen}
                aria-label={t.nav.languageButtonLabel}
                onClick={() => setIsLangMenuOpen((prev) => !prev)}
                className="min-h-[44px] px-3 py-2 rounded-xl bg-[#F7F3EA] hover:bg-[#EDE6D8] text-[#4C453D] text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5"
              >
                <Globe className="w-4 h-4 text-[#6B8B74]" aria-hidden="true" />
                <span>{currentLangOption.nativeName}</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#6E665C]" aria-hidden="true" />
              </button>

              {isLangMenuOpen && (
                <div
                  role="listbox"
                  aria-label={t.nav.languageButtonLabel}
                  className="absolute right-0 mt-2 w-44 bg-white border border-[#EAE2D3] rounded-2xl p-1.5 shadow-lg z-40"
                >
                  {SUPPORTED_LANGUAGES.map((option) => {
                    const isActive = option.code === lang;
                    return (
                      <button
                        key={option.code}
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        onClick={() => handleSelectLanguage(option.code)}
                        className={`w-full min-h-[40px] px-3 py-2 rounded-xl text-xs sm:text-sm flex items-center justify-between transition-colors ${
                          isActive
                            ? 'bg-[#EEF4EF] text-[#3F5947] font-semibold'
                            : 'text-[#4C453D] hover:bg-[#FAF7F0]'
                        }`}
                      >
                        <span className="whitespace-nowrap">{option.nativeName}</span>
                        {isActive && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setIsBreathingOpen(true)}
              className="min-h-[44px] px-3.5 sm:px-4 py-2 rounded-xl bg-[#6B8B74] text-white text-xs sm:text-sm font-medium hover:bg-[#5B7963] transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B8B74]"
            >
              <Wind className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">{t.nav.breatheButton}</span>
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 space-y-10">
        {/* Welcome / Non-judgmental intro */}
        <section aria-labelledby="battery-heading" id="battery">
          <div className="mb-6 space-y-2">
            <p className="text-sm text-[#6E665C] flex flex-wrap items-center gap-2">
              <span>{t.battery.welcomeA}</span>
              <span aria-hidden="true">·</span>
              <span>{t.battery.welcomeB}</span>
            </p>
            <h1
              id="battery-heading"
              className="font-display text-3xl sm:text-4xl text-[#2F2A24] leading-snug"
              style={{ textWrap: 'balance' }}
            >
              {t.battery.heading}
            </h1>
          </div>

          {/* Primary 2-Column Sanctuary Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Dominant Anchor: Energy Battery Check-In */}
            <div className="lg:col-span-7 bg-white border border-[#EAE2D3] rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
              <div className="flex flex-col sm:flex-row items-center gap-7 sm:gap-9">
                {/* Cute Smartphone-style Battery Graphic */}
                <div className="shrink-0 flex flex-col items-center">
                  <div className="relative" aria-hidden="true">
                    <svg
                      width="136"
                      height="214"
                      viewBox="0 0 136 214"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="drop-shadow-sm"
                    >
                      <rect
                        x="46"
                        y="4"
                        width="44"
                        height="12"
                        rx="6"
                        fill="#D9D0C1"
                      />
                      <rect
                        x="10"
                        y="16"
                        width="116"
                        height="190"
                        rx="28"
                        fill="#FAF7F0"
                        stroke="#DDD4C3"
                        strokeWidth="3"
                      />
                      <defs>
                        <clipPath id="batteryClip">
                          <rect x="18" y="24" width="100" height="174" rx="21" />
                        </clipPath>
                      </defs>
                      <g clipPath="url(#batteryClip)">
                        <rect
                          x="18"
                          y={24 + (174 * (100 - battery)) / 100}
                          width="100"
                          height={(174 * battery) / 100 + 4}
                          fill={batteryVisual.fill}
                          style={{
                            transition:
                              'y 380ms cubic-bezier(0.16, 1, 0.3, 1), height 380ms cubic-bezier(0.16, 1, 0.3, 1), fill 300ms ease',
                          }}
                        />
                        <rect
                          x="26"
                          y="32"
                          width="10"
                          height="156"
                          rx="5"
                          fill="#FFFFFF"
                          fillOpacity="0.24"
                        />
                      </g>

                      {batteryVisual.mood === 'sleepy' && (
                        <g stroke="#2F2A24" strokeWidth="2.8" strokeLinecap="round">
                          <path d="M46 106 Q52 111 58 106" fill="none" />
                          <path d="M78 106 Q84 111 90 106" fill="none" />
                          <circle cx="68" cy="119" r="3" fill="#2F2A24" stroke="none" />
                          <text
                            x="96"
                            y="86"
                            fill="#6E665C"
                            fontSize="12"
                            fontFamily="Jua, Nunito, sans-serif"
                            stroke="none"
                          >
                            zzz
                          </text>
                        </g>
                      )}
                      {batteryVisual.mood === 'calm' && (
                        <g>
                          <circle cx="51" cy="106" r="3.5" fill="#2F2A24" />
                          <circle cx="85" cy="106" r="3.5" fill="#2F2A24" />
                          <path
                            d="M62 117 Q68 122 74 117"
                            stroke="#2F2A24"
                            strokeWidth="2.6"
                            strokeLinecap="round"
                            fill="none"
                          />
                          <circle cx="43" cy="114" r="4.5" fill="#E9A395" fillOpacity="0.45" />
                          <circle cx="93" cy="114" r="4.5" fill="#E9A395" fillOpacity="0.45" />
                        </g>
                      )}
                      {batteryVisual.mood === 'gentle' && (
                        <g>
                          <path
                            d="M46 107 Q52 100 58 107"
                            stroke="#2F2A24"
                            strokeWidth="2.8"
                            strokeLinecap="round"
                            fill="none"
                          />
                          <path
                            d="M78 107 Q84 100 90 107"
                            stroke="#2F2A24"
                            strokeWidth="2.8"
                            strokeLinecap="round"
                            fill="none"
                          />
                          <path
                            d="M61 116 Q68 124 75 116"
                            stroke="#2F2A24"
                            strokeWidth="2.8"
                            strokeLinecap="round"
                            fill="none"
                          />
                          <circle cx="42" cy="115" r="5" fill="#E9A395" fillOpacity="0.5" />
                          <circle cx="94" cy="115" r="5" fill="#E9A395" fillOpacity="0.5" />
                        </g>
                      )}
                    </svg>
                  </div>
                  {paceMode === 'recharge' && (
                    <span className="mt-2 text-xs font-medium text-[#5B7963] inline-flex items-center gap-1.5">
                      <Coffee className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.battery.pluggedIn}</span>
                    </span>
                  )}
                </div>

                {/* Battery Readout & Controls */}
                <div className="flex-1 w-full space-y-5">
                  <div>
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-5xl text-[#2F2A24] tabular-nums">
                        {battery}%
                      </span>
                      <span className="text-sm font-medium text-[#6E665C]">
                        {batteryVisual.statusText}
                      </span>
                    </div>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-[#4C453D]">
                      {batteryVisual.message}
                    </p>
                  </div>

                  {/* Smooth Slider */}
                  <div className="space-y-2">
                    <label
                      htmlFor="energy-slider"
                      className="block text-xs font-medium text-[#6E665C]"
                    >
                      {t.battery.sliderLabel}
                    </label>
                    <input
                      id="energy-slider"
                      type="range"
                      min={1}
                      max={100}
                      value={battery}
                      onChange={(e) => setBattery(Number(e.target.value))}
                      style={{ background: sliderBackground }}
                      className="w-full energy-slider focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6B8B74]"
                    />
                  </div>

                  {/* 4 Quick Presets */}
                  <div className="grid grid-cols-2 gap-2">
                    {BATTERY_PRESET_VALUES.map((val) => {
                      const isSelected = Math.abs(battery - val) <= 4;
                      return (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setBattery(val)}
                          className={`min-h-[44px] px-3 py-2 rounded-xl text-xs sm:text-[13px] font-medium transition-colors whitespace-nowrap inline-flex items-center justify-center gap-1.5 ${
                            isSelected
                              ? 'bg-[#2F2A24] text-[#FDFBF7]'
                              : 'bg-[#F7F3EA] text-[#4C453D] hover:bg-[#EDE6D8]'
                          }`}
                        >
                          <span className="truncate">{t.battery.presets[val]}</span>
                          {val === 15 && (
                            <svg
                              width="20"
                              height="12"
                              viewBox="0 0 20 12"
                              fill="none"
                              aria-hidden="true"
                              className="shrink-0"
                            >
                              <rect
                                x="0.75"
                                y="1"
                                width="16.5"
                                height="10"
                                rx="2.5"
                                fill={isSelected ? '#3D362E' : '#FFFFFF'}
                                stroke={isSelected ? '#A69B8D' : '#B7ACA0'}
                                strokeWidth="1.2"
                              />
                              <rect
                                x="2.5"
                                y="2.8"
                                width="3.5"
                                height="6.4"
                                rx="1"
                                fill="#E47A68"
                              />
                              <rect
                                x="17.8"
                                y="3.7"
                                width="1.7"
                                height="4.6"
                                rx="0.8"
                                fill={isSelected ? '#A69B8D' : '#B7ACA0'}
                              />
                            </svg>
                          )}
                          {val === 90 && (
                            <svg
                              width="20"
                              height="12"
                              viewBox="0 0 20 12"
                              fill="none"
                              aria-hidden="true"
                              className="shrink-0"
                            >
                              <rect
                                x="0.75"
                                y="1"
                                width="16.5"
                                height="10"
                                rx="2.5"
                                fill={isSelected ? '#3D362E' : '#FFFFFF'}
                                stroke={isSelected ? '#A69B8D' : '#B7ACA0'}
                                strokeWidth="1.2"
                              />
                              <rect
                                x="2.5"
                                y="2.8"
                                width="12.6"
                                height="6.4"
                                rx="1"
                                fill="#6CA37B"
                              />
                              <rect
                                x="17.8"
                                y="3.7"
                                width="1.7"
                                height="4.6"
                                rx="0.8"
                                fill={isSelected ? '#A69B8D' : '#B7ACA0'}
                              />
                            </svg>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Zero-Guilt Neutral Choice Section */}
              <div className="mt-7 pt-6 border-t border-[#EFE9DC] space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <p className="text-[15px] font-semibold text-[#2F2A24]">
                    {t.battery.paceQuestion}
                  </p>
                  {isLowEnergy && (
                    <span className="text-xs text-[#8D6257]">
                      {t.battery.lowEnergyNotice}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => handleSelectPace('recharge')}
                    className={`min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap inline-flex items-center gap-2 ${
                      paceMode === 'recharge'
                        ? 'bg-[#6B8B74] text-white'
                        : 'bg-[#EEF4EF] text-[#3F5947] hover:bg-[#E1ECE3]'
                    }`}
                  >
                    <Coffee className="w-4 h-4" aria-hidden="true" />
                    <span>{t.battery.rechargeButton}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSelectPace('steady')}
                    className={`min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap inline-flex items-center gap-2 ${
                      paceMode === 'steady'
                        ? 'bg-[#2F2A24] text-white'
                        : 'bg-[#F7F3EA] text-[#4C453D] hover:bg-[#EDE6D8]'
                    }`}
                  >
                    <Feather className="w-4 h-4" aria-hidden="true" />
                    <span>{t.battery.steadyButton}</span>
                  </button>
                </div>

                {paceMode !== 'undecided' && (
                  <p className="text-sm text-[#6E665C] pt-1">
                    {paceMode === 'recharge'
                      ? t.battery.rechargeFeedback
                      : t.battery.steadyFeedback}
                  </p>
                )}
              </div>
            </div>

            {/* Right Column: Daily One-Line Encouragement + Optional Watch Sync */}
            <div className="lg:col-span-5 bg-white border border-[#EAE2D3] rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
              {/* 4.1 Daily One-Line Encouragement */}
              <div id="warmth" className="space-y-4">
                <div className="flex items-center justify-between text-xs text-[#6E665C] gap-2">
                  <span className="truncate">
                    {t.warmth.kickerPrefix} · {t.warmth.lines[lineIndex].theme}
                  </span>
                  <span className="tabular-nums shrink-0">
                    {lineIndex + 1} / {t.warmth.lines.length}
                  </span>
                </div>

                <blockquote className="text-lg sm:text-[19px] leading-relaxed text-[#2F2A24] font-medium">
                  “{t.warmth.lines[lineIndex].text}”
                </blockquote>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={handleCycleDevotional}
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-[#F4F1FA] text-[#5B5275] hover:bg-[#EAE4F5] text-sm font-medium transition-colors inline-flex items-center gap-2 whitespace-nowrap"
                  >
                    <RefreshCw className="w-4 h-4" aria-hidden="true" />
                    <span>{t.warmth.nextButton}</span>
                  </button>
                </div>
              </div>

              {/* Hairline Divider */}
              <div className="border-t border-[#EFE9DC] my-6" />

              {/* Step 3: Optional Smartwatch Heart Rate Sync */}
              <div id="watch" className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Watch className="w-4 h-4 text-[#6E665C] shrink-0" aria-hidden="true" />
                    <span className="text-sm font-semibold text-[#2F2A24] truncate">
                      {t.watch.title}
                    </span>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={watchConnected}
                    onClick={() => {
                      const next = !watchConnected;
                      setWatchConnected(next);
                      setWatchSimState(next ? 'sustained-high' : 'calm');
                      setWatchNoteDismissed(false);
                      if (next) {
                        setWatchMessageIndex(
                          Math.floor(Math.random() * t.watch.checkinMessages.length)
                        );
                      }
                    }}
                    className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-medium transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-2 ${
                      watchConnected
                        ? 'bg-[#6B8B74] text-white'
                        : 'bg-[#F7F3EA] text-[#6E665C] hover:bg-[#EDE6D8]'
                    }`}
                  >
                    <span>{watchConnected ? t.watch.onLabel : t.watch.offLabel}</span>
                  </button>
                </div>

                {/* Helper text with collapsible accordion toggle (▾) */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm leading-relaxed text-[#6E665C]">
                      {t.watch.helperText}
                    </p>
                    <button
                      type="button"
                      aria-expanded={isWatchInfoOpen}
                      aria-label={t.watch.infoAriaLabel}
                      onClick={() => setIsWatchInfoOpen((prev) => !prev)}
                      className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-[#FAF7F0] hover:bg-[#EFE9DC] text-[#6E665C] hover:text-[#2F2A24] transition-colors shrink-0"
                    >
                      <span
                        aria-hidden="true"
                        className="text-sm leading-none transition-transform duration-200 inline-block"
                        style={{
                          transform: isWatchInfoOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        }}
                      >
                        ▾
                      </span>
                    </button>
                  </div>

                  {isWatchInfoOpen && (
                    <div className="bg-[#FAF7F0] rounded-2xl px-4 py-3.5 space-y-2 text-xs leading-relaxed text-[#4C453D]">
                      <p>
                        <strong className="font-semibold text-[#2F2A24]">
                          {t.watch.infoSpikeTitle}
                        </strong>
                        {' · '}
                        {t.watch.infoSpikeBody}
                      </p>
                      <p>
                        <strong className="font-semibold text-[#2F2A24]">
                          {t.watch.infoGentleTitle}
                        </strong>
                        {' · '}
                        {t.watch.infoGentleBody}
                      </p>
                    </div>
                  )}
                </div>

                {watchConnected && (
                  <div className="space-y-4">
                    {/* Heart Rate Readout + Micro SVG Trace */}
                    <div className="flex items-center justify-between gap-4 bg-[#FAF7F0] rounded-2xl px-4 py-3">
                      <div>
                        <div className="flex items-baseline gap-2">
                          <Heart
                            className="w-4 h-4 self-center"
                            style={{ color: watchMetrics.strokeColor }}
                            aria-hidden="true"
                          />
                          <span className="font-display text-2xl text-[#2F2A24] tabular-nums">
                            {watchMetrics.bpm}
                          </span>
                          <span className="text-xs text-[#6E665C]">{t.watch.bpmUnit}</span>
                        </div>
                        <p className="text-xs text-[#6E665C] mt-0.5 tabular-nums">
                          {watchMetrics.durationText}
                        </p>
                      </div>

                      <svg
                        width="136"
                        height="44"
                        viewBox="0 0 148 44"
                        fill="none"
                        aria-hidden="true"
                      >
                        <polyline
                          points={watchMetrics.sparkPoints}
                          stroke={watchMetrics.strokeColor}
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>

                    {/* Temporary Spike Ignore Check */}
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setWatchSimState((prev) =>
                            prev === 'brief-spike' ? 'sustained-high' : 'brief-spike'
                          );
                          setWatchNoteDismissed(false);
                        }}
                        className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-medium transition-colors whitespace-nowrap ${
                          watchSimState === 'brief-spike'
                            ? 'bg-[#2F2A24] text-white'
                            : 'bg-[#F7F3EA] text-[#4C453D] hover:bg-[#EDE6D8]'
                        }`}
                      >
                        {watchSimState === 'brief-spike'
                          ? t.watch.spikeToggleOn
                          : t.watch.spikeToggleOff}
                      </button>
                    </div>

                    {watchSimState === 'brief-spike' && (
                      <p className="text-sm text-[#4F6A57] bg-[#EEF4EF] rounded-2xl px-4 py-3 leading-relaxed">
                        {t.watch.spikeMessage}
                      </p>
                    )}

                    {(watchSimState === 'sustained-high' || watchSimState === 'calm') &&
                      !watchNoteDismissed && (
                        <div className="bg-[#FBF1EE] rounded-2xl px-4 py-4 space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-medium text-[#8E4F41]">
                              {t.watch.checkinHeader}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setWatchMessageIndex(
                                  (prev) => (prev + 1) % t.watch.checkinMessages.length
                                )
                              }
                              className="min-h-[44px] px-3 py-1.5 rounded-lg bg-white/80 hover:bg-white text-[#8E4F41] text-xs font-medium transition-colors whitespace-nowrap inline-flex items-center gap-1"
                            >
                              <RefreshCw className="w-3 h-3" aria-hidden="true" />
                              <span>{t.watch.cycleCheckin}</span>
                            </button>
                          </div>

                          <p className="text-sm text-[#3F2E2A] leading-relaxed">
                            {t.watch.checkinMessages[watchMessageIndex]}
                          </p>

                          <div className="flex flex-wrap gap-2 pt-0.5">
                            <button
                              type="button"
                              onClick={() => setIsBreathingOpen(true)}
                              className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#CE7F6C] text-white text-xs font-medium hover:bg-[#BD6E5B] transition-colors whitespace-nowrap"
                            >
                              {t.watch.breatheAction}
                            </button>
                            <button
                              type="button"
                              onClick={() => setWatchNoteDismissed(true)}
                              className="min-h-[44px] px-3.5 py-2 rounded-xl bg-white text-[#6E665C] text-xs font-medium hover:bg-[#F7F3EA] transition-colors whitespace-nowrap"
                            >
                              {t.watch.keepGoingAction}
                            </button>
                          </div>
                        </div>
                      )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Just One + Letting Go Receipt */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Step 4.3: Just One */}
          <div
            id="just-one"
            className="lg:col-span-6 bg-white border border-[#EAE2D3] rounded-3xl p-6 sm:p-8 space-y-6"
          >
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6E665C]">
                <span>{t.justOne.kicker}</span>
                <span className="tabular-nums">
                  {t.justOne.stats(visibleTasks.length, completedCount)}
                </span>
              </div>
              <h2 className="font-display text-2xl text-[#2F2A24]">
                {t.justOne.heading}
              </h2>
            </div>

            {/* Center Single Card */}
            <div className="bg-[#FAF7F0] rounded-2xl p-6 sm:p-7 text-center space-y-5">
              {isShowingCareAction ? (
                <>
                  <p className="text-xs font-medium text-[#5B7963]">
                    {t.justOne.careLabel}
                  </p>
                  <p
                    className="font-display text-2xl text-[#2F2A24] leading-snug"
                    style={{ textWrap: 'balance' }}
                  >
                    {t.justOne.careActions[careActionIndex]}
                  </p>
                </>
              ) : currentCenterTask ? (
                <>
                  <p className="text-xs text-[#6E665C]">{t.justOne.currentLabel}</p>
                  <p
                    className="font-display text-2xl text-[#2F2A24] leading-snug"
                    style={{ textWrap: 'balance' }}
                  >
                    {getTaskText(currentCenterTask)}
                  </p>
                </>
              ) : (
                <>
                  <p className="text-xs text-[#5B7963]">{t.justOne.emptyLabel}</p>
                  <p className="font-display text-2xl text-[#2F2A24] leading-snug">
                    {t.justOne.emptyTitle}
                  </p>
                </>
              )}

              {justOneMessageKey && (
                <p className="text-sm text-[#5B7963] leading-relaxed">
                  {t.justOne.feedback[justOneMessageKey]}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                {(currentCenterTask || isShowingCareAction) && (
                  <button
                    type="button"
                    onClick={handleCompleteCenterTask}
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#6B8B74] text-white text-sm font-medium hover:bg-[#5B7963] transition-colors inline-flex items-center gap-2 whitespace-nowrap"
                  >
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>{t.justOne.completeButton}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handlePassCenterTask}
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-white text-[#4C453D] hover:bg-[#EFE9DC] text-sm font-medium transition-colors inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <SkipForward className="w-4 h-4" aria-hidden="true" />
                  <span>{t.justOne.passButton}</span>
                </button>
              </div>
            </div>

            {/* Brain-dump Input (keeps full list hidden) */}
            <form onSubmit={handleAddTask} className="flex gap-2">
              <label htmlFor="brain-dump-input" className="sr-only">
                {t.justOne.inputLabel}
              </label>
              <input
                id="brain-dump-input"
                type="text"
                value={taskInput}
                onChange={(e) => setTaskInput(e.target.value)}
                placeholder={t.justOne.inputPlaceholder}
                className="flex-1 min-h-[44px] px-4 rounded-xl bg-[#FAF7F0] border border-[#E6DEC8] text-sm text-[#2F2A24] placeholder:text-[#968D81] focus:outline-none focus:border-[#6B8B74]"
              />
              <button
                type="submit"
                className="min-h-[44px] px-4 rounded-xl bg-[#2F2A24] text-white text-sm font-medium hover:bg-[#443D35] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>{t.justOne.addButton}</span>
              </button>
            </form>

            {/* Quiet Collapsible Drawer for Hidden Backlog */}
            <div className="pt-2 border-t border-[#EFE9DC]">
              <button
                type="button"
                onClick={() => setShowAllTasks((prev) => !prev)}
                className="min-h-[44px] w-full flex items-center justify-between text-xs font-medium text-[#6E665C] hover:text-[#2F2A24] transition-colors text-left gap-2"
              >
                <span>{t.justOne.backlogToggle(tasks.length)}</span>
                {showAllTasks ? (
                  <ChevronUp className="w-4 h-4 shrink-0" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                )}
              </button>

              {showAllTasks && (
                <ul className="mt-2 divide-y divide-[#EFE9DC]">
                  {tasks.length === 0 ? (
                    <li className="py-3 text-sm text-[#6E665C]">
                      {t.justOne.backlogEmpty}
                    </li>
                  ) : (
                    tasks.map((item, idx) => {
                      const label = getTaskText(item);
                      return (
                        <li
                          key={item.id}
                          className="py-2.5 flex items-center justify-between gap-3 text-sm"
                        >
                          <span
                            className={
                              isLowEnergy && idx >= (paceMode === 'recharge' ? 1 : 2)
                                ? 'text-[#9A9083]'
                                : 'text-[#2F2A24]'
                            }
                          >
                            {label}
                            {isLowEnergy && idx >= (paceMode === 'recharge' ? 1 : 2) && (
                              <span className="ml-2 text-xs text-[#9A9083]">
                                {t.justOne.restingTag}
                              </span>
                            )}
                          </span>
                          <button
                            type="button"
                            aria-label={t.justOne.deleteAria(label)}
                            onClick={() =>
                              setTasks((prev) => prev.filter((x) => x.id !== item.id))
                            }
                            className="min-h-[44px] min-w-[44px] flex items-center justify-center text-[#9A9083] hover:text-[#CE7F6C] transition-colors"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </li>
                      );
                    })
                  )}
                </ul>
              )}
            </div>
          </div>

          {/* Step 4.2: Not-To-Do List & Letting Go Receipt */}
          <div
            id="receipt"
            className="lg:col-span-6 bg-white border border-[#EAE2D3] rounded-3xl p-6 sm:p-8 space-y-6"
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs text-[#6E665C] gap-2">
                <span>{t.receipt.kicker}</span>
                <span className="tabular-nums shrink-0">
                  {t.receipt.selectedCount(chosenLetGoItems.length)}
                </span>
              </div>
              <h2 className="font-display text-2xl text-[#2F2A24]">
                {t.receipt.heading}
              </h2>
            </div>

            {/* Selectable Not-To-Do Options */}
            <div className="flex flex-wrap gap-2">
              {allLetGoOptions.map((item) => {
                const isSelected = selectedLetGoIds.includes(item.id);
                const label = getLetGoLabel(item);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleToggleLetGoItem(item.id)}
                    className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors text-left ${
                      isSelected
                        ? 'bg-[#847B9E] text-white'
                        : 'bg-[#F7F3EA] text-[#4C453D] hover:bg-[#EDE6D8]'
                    }`}
                  >
                    {isSelected ? `✓ ${label}` : label}
                  </button>
                );
              })}
            </div>

            {/* Custom Not-To-Do Input */}
            <form onSubmit={handleAddCustomLetGo} className="flex gap-2">
              <label htmlFor="custom-letgo-input" className="sr-only">
                {t.receipt.inputLabel}
              </label>
              <input
                id="custom-letgo-input"
                type="text"
                value={customLetGoInput}
                onChange={(e) => setCustomLetGoInput(e.target.value)}
                placeholder={t.receipt.inputPlaceholder}
                className="flex-1 min-h-[44px] px-4 rounded-xl bg-[#FAF7F0] border border-[#E6DEC8] text-sm text-[#2F2A24] placeholder:text-[#968D81] focus:outline-none focus:border-[#847B9E]"
              />
              <button
                type="submit"
                className="min-h-[44px] px-4 rounded-xl bg-[#847B9E] text-white text-sm font-medium hover:bg-[#71688B] transition-colors whitespace-nowrap shrink-0"
              >
                {t.receipt.addButton}
              </button>
            </form>

            {/* Tactile Paper Receipt Card */}
            <div className="relative bg-[#FCF9F1] border border-[#E4DCCB] rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex items-start justify-between border-b border-dashed border-[#D6CCBA] pb-3 gap-2">
                <div>
                  <p className="font-display text-lg text-[#2F2A24]">
                    {t.receipt.paperTitle}
                  </p>
                  <p className="font-receipt text-xs text-[#6E665C] tabular-nums">
                    {t.receipt.paperIssuer(getFormattedDate(currentLangOption.locale))}
                  </p>
                </div>
                {receiptSaved && (
                  <span className="font-display text-xs text-[#5B7963] border border-[#6B8B74] rounded-lg px-2.5 py-1 rotate-[-4deg] shrink-0">
                    {t.receipt.stampText}
                  </span>
                )}
              </div>

              {chosenLetGoItems.length === 0 ? (
                <p className="py-4 text-sm text-center text-[#6E665C]">
                  {t.receipt.emptyPrompt}
                </p>
              ) : (
                <ul className="space-y-2.5">
                  {chosenLetGoItems.map((item, idx) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-4 text-sm text-[#2F2A24]"
                    >
                      <span className="truncate">
                        0{idx + 1}. {getLetGoLabel(item)}
                      </span>
                      <span className="font-receipt text-xs text-[#5B7963] tabular-nums shrink-0">
                        {t.receipt.savedMinutesTag(item.savedMinutes)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="border-t border-dashed border-[#D6CCBA] pt-3 space-y-1.5">
                <div className="flex items-center justify-between text-sm font-semibold text-[#2F2A24]">
                  <span>{t.receipt.totalTimeLabel}</span>
                  <span className="font-receipt text-base text-[#5B7963] tabular-nums">
                    {t.receipt.formatDuration(totalSavedMinutes)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-[#6E665C]">
                  <span>{t.receipt.guiltLeftLabel}</span>
                  <span className="font-receipt tabular-nums">0%</span>
                </div>
              </div>

              {receiptSaved && (
                <div className="bg-[#EEF4EF] rounded-xl px-4 py-3 text-sm text-[#3F5947] leading-relaxed">
                  {t.receipt.blessings[blessingIndex]}
                </div>
              )}

              <div className="pt-1 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
                <span className="text-xs text-[#6E665C]">
                  {t.receipt.footerNote}
                </span>
                <button
                  type="button"
                  onClick={handleSaveReceipt}
                  disabled={chosenLetGoItems.length === 0}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-[#2F2A24] text-white text-xs font-medium hover:bg-[#443D35] disabled:opacity-40 transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {receiptSaved ? t.receipt.saveAgainButton : t.receipt.saveButton}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Step 2: Bottom Mini YouTube Piano BGM Bar (Paused by default) */}
      <aside
        aria-label={t.bgm.ariaLabel}
        className="fixed bottom-0 left-0 right-0 z-40 bg-[#FDFBF7]/95 backdrop-blur-md border-t border-[#E6DEC8]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {isBgmDrawerOpen && (
            <div className="pt-4 pb-3 border-b border-[#EFE9DC] space-y-3">
              <div className="flex items-center justify-between gap-3">
                <div className="space-y-0.5 min-w-0">
                  <p className="text-xs text-[#6E665C]">{t.bgm.drawerKicker}</p>
                  <p className="text-sm font-semibold text-[#2F2A24] truncate">
                    {activeTrackText.title} · {activeTrackText.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsBgmDrawerOpen(false)}
                  className="min-h-[44px] px-3 py-2 rounded-xl bg-[#F7F3EA] text-[#6E665C] hover:text-[#2F2A24] text-xs font-medium whitespace-nowrap shrink-0 inline-flex items-center gap-1.5"
                >
                  <ChevronDown className="w-4 h-4" aria-hidden="true" />
                  <span>{t.bgm.collapseButton}</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {PIANO_TRACK_CONFIGS.map((track) => {
                  const isActive = track.id === selectedTrackId;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => handleSelectTrack(track.id)}
                      className={`min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                        isActive
                          ? 'bg-[#6B8B74] text-white'
                          : 'bg-[#F7F3EA] text-[#4C453D] hover:bg-[#EDE6D8]'
                      }`}
                    >
                      {t.bgm.tracks[track.id].presetLabel}
                    </button>
                  );
                })}
              </div>

              {!hasActivatedPlayer && (
                <p className="text-xs text-[#6E665C]">{t.bgm.prePlayHint}</p>
              )}
            </div>
          )}

          {/* Persistent Single Row + Single Persistent YouTube IFrame */}
          <div className="py-2 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0 flex-1">
              {hasActivatedPlayer ? (
                <div
                  className={
                    isBgmDrawerOpen
                      ? 'w-44 sm:w-52 aspect-video rounded-xl overflow-hidden border border-[#E6DEC8] bg-[#F7F3EA] shrink-0'
                      : 'w-11 h-10 rounded-lg overflow-hidden border border-[#E6DEC8] bg-[#F7F3EA] shrink-0'
                  }
                >
                  <iframe
                    ref={iframeRef}
                    key={activeTrackConfig.videoId}
                    title={activeTrackText.title}
                    src={`https://www.youtube.com/embed/${activeTrackConfig.videoId}?autoplay=1&enablejsapi=1&rel=0&modestbranding=1${
                      typeof window !== 'undefined' &&
                      window.location.origin.startsWith('http')
                        ? `&origin=${encodeURIComponent(window.location.origin)}`
                        : ''
                    }`}
                    allow="autoplay; encrypted-media"
                    referrerPolicy="strict-origin-when-cross-origin"
                    className="w-full h-full border-0"
                  />
                </div>
              ) : (
                <Music className="w-4 h-4 text-[#6B8B74] shrink-0" aria-hidden="true" />
              )}

              <div className="min-w-0 flex items-center gap-2 text-xs sm:text-sm">
                <span className="font-medium text-[#2F2A24] truncate">
                  {activeTrackText.title}
                </span>
                <span className="hidden md:inline text-[#6E665C] truncate">
                  · {isBgmPlaying ? t.bgm.statusPlaying : t.bgm.statusPaused}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsBgmDrawerOpen((prev) => !prev)}
                className="min-h-[44px] px-3 py-1.5 rounded-xl bg-[#F7F3EA] text-[#4C453D] hover:bg-[#EDE6D8] text-xs font-medium transition-colors whitespace-nowrap inline-flex items-center gap-1"
              >
                <Activity className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.bgm.moodsButton}</span>
              </button>

              <button
                type="button"
                onClick={handleToggleBgm}
                className={`min-h-[44px] px-4 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition-colors whitespace-nowrap inline-flex items-center gap-1.5 ${
                  isBgmPlaying
                    ? 'bg-[#2F2A24] text-white hover:bg-[#443D35]'
                    : 'bg-[#6B8B74] text-white hover:bg-[#5B7963]'
                }`}
              >
                {isBgmPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.bgm.pauseButton}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.bgm.playButton}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Gentle Breathing Modal (User-triggered only) */}
      {isBreathingOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="breathing-title"
          className="fixed inset-0 z-50 bg-[#2F2A24]/35 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="w-full max-w-md bg-[#FDFBF7] border border-[#EAE2D3] rounded-3xl p-8 text-center space-y-6">
            <div className="flex items-center justify-between">
              <span id="breathing-title" className="text-xs font-medium text-[#6E665C]">
                {t.breathing.title}
              </span>
              <button
                type="button"
                aria-label={t.breathing.closeAria}
                onClick={() => setIsBreathingOpen(false)}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#6E665C] hover:bg-[#F7F3EA]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="py-6 flex flex-col items-center justify-center">
              <div
                className="w-40 h-40 rounded-full bg-[#EEF4EF] border border-[#C9DBC9] flex items-center justify-center transition-transform duration-[4000ms] ease-in-out"
                style={{
                  transform:
                    breathPhase === 'inhale'
                      ? 'scale(1.16)'
                      : breathPhase === 'hold'
                      ? 'scale(1.16)'
                      : 'scale(0.92)',
                }}
              >
                <span className="font-display text-xl sm:text-2xl text-[#3F5947] px-3">
                  {t.breathing[breathPhase]}
                </span>
              </div>
            </div>

            <p className="text-sm text-[#6E665C] leading-relaxed">
              {t.breathing.guide}
            </p>

            <button
              type="button"
              onClick={() => setIsBreathingOpen(false)}
              className="min-h-[44px] w-full rounded-xl bg-[#6B8B74] text-white text-sm font-medium hover:bg-[#5B7963] transition-colors"
            >
              {t.breathing.returnButton}
            </button>
          </div>
        </div>
      )}

      {/* Dual-Side Pastel Blessing Fireworks Overlay */}
      <canvas
        ref={fireworksCanvasRef}
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-50"
      />
    </div>
  );
}
