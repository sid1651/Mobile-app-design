import { createContext, useContext, useMemo, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { TripHistory } from './components/TripHistory';

const DK = {
  outer: '#07111F',
  page: '#0F1320',
  surface: '#161D2F',
  surface2: '#1A2138',
  surface3: '#131929',
  border: '#252D45',
  border2: '#2D3654',
  text: '#E2E8F0',
  text2: '#CBD5E1',
  muted: '#8892A4',
  faint: '#6B7894',
  accent: '#2563EB',
  accentBg: 'rgba(37,99,235,0.18)',
  accentBg2: 'rgba(37,99,235,0.10)',
  navBg: '#0F1823',
  inputBg: '#1A2138',
  hover: '#1A2138',
  green: '#22C55E',
  greenBg: 'rgba(34,197,94,0.12)',
  orange: '#FB923C',
  orangeBg: 'rgba(251,146,60,0.12)',
  amber: '#FBBF24',
  amberBg: 'rgba(245,158,11,0.12)',
  red: '#EF4444',
  redBg: 'rgba(239,68,68,0.12)',
  loaderBg: 'rgba(15,19,32,0.92)',
  roadBg: '#252D45',
  roadDash: '#4A5580',
  cardShadow: '0 12px 40px rgba(0,0,0,0.35)',
};

const LT = {
  outer: '#DDE7F3',
  page: '#F0F3F8',
  surface: '#FFFFFF',
  surface2: '#F5F8FF',
  surface3: '#F9FAFB',
  border: '#E5E7EB',
  border2: '#D1D5DB',
  text: '#111827',
  text2: '#374151',
  muted: '#6B7280',
  faint: '#9CA3AF',
  accent: '#1A73E8',
  accentBg: '#E8F0FE',
  accentBg2: '#DBEAFE',
  navBg: '#FFFFFF',
  inputBg: '#F5F8FF',
  hover: '#F9FAFB',
  green: '#0F9D58',
  greenBg: '#E6F4EA',
  orange: '#F57C00',
  orangeBg: '#FFF3E0',
  amber: '#F57F17',
  amberBg: '#FFF8E1',
  red: '#D32F2F',
  redBg: '#FFEBEE',
  loaderBg: 'rgba(255,255,255,0.88)',
  roadBg: '#E5E7EB',
  roadDash: '#9CA3AF',
  cardShadow: '0 12px 36px rgba(15,23,42,0.10)',
};

type Theme = typeof DK;

const ThemeCtx = createContext<{ c: Theme; dark: boolean; toggle: () => void }>({
  c: DK,
  dark: true,
  toggle: () => {},
});

export const useTheme = () => useContext(ThemeCtx);

function PhoneShell() {
  const { c, dark, toggle } = useTheme();

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 sm:p-8 transition-colors duration-300"
      style={{
        background: `radial-gradient(circle at top, ${dark ? '#15325E' : '#FFFFFF'} 0%, ${c.outer} 55%)`,
      }}
    >
      <div className="relative">
        <button
          type="button"
          onClick={toggle}
          className="absolute -top-3 right-5 z-[80] w-11 h-11 rounded-full border flex items-center justify-center shadow-lg transition-transform active:scale-90"
          style={{ background: c.surface, borderColor: c.border, color: c.text }}
          aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {dark ? <Sun size={18} strokeWidth={2.2} /> : <Moon size={18} strokeWidth={2.2} />}
        </button>

        <div
          className="relative w-[400px] h-[844px] rounded-[54px] p-[8px] flex-shrink-0"
          style={{
            background: 'linear-gradient(180deg, #0B0B0F 0%, #1E1F27 100%)',
            boxShadow: c.cardShadow,
          }}
        >
          <div className="absolute top-4 left-1/2 -translate-x-1/2 w-[120px] h-[35px] bg-black rounded-full z-[60]" />

          <div
            className="relative w-full h-full rounded-[46px] overflow-hidden"
            style={{ background: c.page }}
          >
            <TripHistory onBack={() => {}} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [dark, setDark] = useState(true);
  const c = dark ? DK : LT;

  const value = useMemo(
    () => ({
      c,
      dark,
      toggle: () => setDark((prev) => !prev),
    }),
    [c, dark],
  );

  return (
    <ThemeCtx.Provider value={value}>
      <PhoneShell />
    </ThemeCtx.Provider>
  );
}
