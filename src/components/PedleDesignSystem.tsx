// PedleDesignSystem.tsx
// Generated from Figma: https://www.figma.com/design/4Zj18uPZq0Nr7vZHTbiMIf/Pedle-Design-System
import React from 'react';

// ============================================
// Design Tokens
// ============================================
const colors = {
  darkBlue: '#0f2a40',
  cardBackground: '#203854',
  yellow: '#ffe600',
  blue: '#38aaff',
  green: '#14cc00',
  red: '#ff0000',
  white: '#ffffff',
  black: '#000000',
};

// ============================================
// Bottom Bar Button Component
// ============================================
type ButtonVariant = 'default' | 'mute' | 'record' | 'play' | 'close';

interface BottomBarButtonProps {
  variant?: ButtonVariant;
  icon: React.ReactNode;
  onClick?: () => void;
  pressed?: boolean;
}

export function BottomBarButton({
  variant = 'default',
  icon,
  onClick,
  pressed = false,
}: BottomBarButtonProps) {
  const bgColors: Record<ButtonVariant, string> = {
    default: 'bg-white',
    mute: 'bg-[#ffe600]',
    record: 'bg-[#38aaff]',
    play: 'bg-[#14cc00]',
    close: 'bg-red-500',
  };

  return (
    <button
      onClick={onClick}
      className={`
        ${bgColors[variant]}
        ${pressed ? 'scale-95 opacity-80' : ''}
        size-[120px] rounded-full overflow-hidden
        flex items-center justify-center
        cursor-pointer transition-transform
        hover:scale-105 active:scale-95
      `}
    >
      <div className="size-[54px] flex items-center justify-center text-black">
        {icon}
      </div>
    </button>
  );
}

// ============================================
// Navigation Bar Component
// ============================================
interface NavigationBarProps {
  onMute?: () => void;
  onRecord?: () => void;
  onSettings?: () => void;
  onMinus?: () => void;
  onPlus?: () => void;
  onLeft?: () => void;
  onRight?: () => void;
  onPlay?: () => void;
  onClose?: () => void;
}

export function NavigationBar({
  onMute,
  onRecord,
  onSettings,
  onMinus,
  onPlus,
  onLeft,
  onRight,
  onPlay,
  onClose,
}: NavigationBarProps) {
  return (
    <div className="bg-[#0f2a40] w-full h-[120px] px-[70px] py-[10px] flex items-center justify-between">
      {/* Read and Record */}
      <div className="flex gap-10 items-center">
        <BottomBarButton variant="mute" icon={<MuteIcon />} onClick={onMute} />
        <BottomBarButton variant="record" icon={<RecordIcon />} onClick={onRecord} />
      </div>

      {/* Settings */}
      <BottomBarButton variant="default" icon={<SettingsIcon />} onClick={onSettings} />

      {/* Minus and Plus */}
      <div className="flex gap-10 items-center">
        <BottomBarButton variant="default" icon={<MinusIcon />} onClick={onMinus} />
        <BottomBarButton variant="default" icon={<PlusIcon />} onClick={onPlus} />
      </div>

      {/* Left and Right */}
      <div className="flex gap-10 items-center">
        <BottomBarButton variant="default" icon={<LeftIcon />} onClick={onLeft} />
        <BottomBarButton variant="default" icon={<RightIcon />} onClick={onRight} />
      </div>

      {/* Play and Close */}
      <div className="flex gap-10 items-center">
        <BottomBarButton variant="play" icon={<PlayIcon />} onClick={onPlay} />
        <BottomBarButton variant="close" icon={<CloseIcon />} onClick={onClose} />
      </div>
    </div>
  );
}

// ============================================
// Card Component
// ============================================
interface CardProps {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  className?: string;
}

export function Card({ title, subtitle, icon, className = '' }: CardProps) {
  return (
    <div
      className={`
        bg-[#203854] w-[400px] h-[340px]
        flex flex-col gap-3 pr-[30px] pt-[30px]
        ${className}
      `}
    >
      <div className="flex flex-col gap-3 text-white tracking-[0.5px] pl-[30px]">
        <h2 className="font-semibold text-[50px] leading-[60px] font-['Lexend',sans-serif]">
          {title}
        </h2>
        {subtitle && (
          <p className="font-normal text-[38px] leading-[68px] font-['Lexend',sans-serif]">
            {subtitle}
          </p>
        )}
      </div>
      {icon && (
        <div className="flex gap-[30px] items-center pl-[30px]">
          {icon}
        </div>
      )}
    </div>
  );
}

// ============================================
// Agenda Row Component
// ============================================
interface AgendaRowProps {
  time: string;
  task: string;
  checked?: boolean;
  active?: boolean;
  onToggle?: () => void;
}

export function AgendaRow({
  time,
  task,
  checked = false,
  active = false,
  onToggle,
}: AgendaRowProps) {
  return (
    <div
      onClick={onToggle}
      className={`
        ${active ? 'bg-[#ffe600]' : 'bg-white'}
        flex gap-5 items-center px-[30px] py-[14px]
        rounded-3xl w-full max-w-[1080px] cursor-pointer
        transition-colors hover:opacity-90
      `}
    >
      <div className="flex-1 flex gap-10 items-center text-[38px] text-black text-center tracking-[0.5px]">
        <span className="font-semibold leading-[48px] font-['Lexend',sans-serif]">
          {time}
        </span>
        <span className="font-normal leading-[68px] font-['Lexend',sans-serif]">
          {task}
        </span>
      </div>
      <div className="size-[80px] flex items-center justify-center">
        {checked ? <CheckedIcon /> : <UncheckedIcon />}
      </div>
    </div>
  );
}

// ============================================
// Icons (SVG Components)
// ============================================
const MuteIcon = () => (
  <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
    <rect x="20" y="10" width="16" height="60" rx="4" fill="black" />
    <rect x="44" y="10" width="16" height="60" rx="4" fill="black" />
  </svg>
);

const RecordIcon = () => <div className="size-[43px] bg-black rounded-[25px]" />;

const SettingsIcon = () => (
  <svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2">
    <circle cx="12" cy="12" r="3" />
    <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
  </svg>
);

const MinusIcon = () => <div className="w-[60px] h-[12px] bg-black rounded-[3px]" />;

const PlusIcon = () => (
  <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
    <rect x="24" y="0" width="12" height="60" rx="3" fill="black" />
    <rect x="0" y="24" width="60" height="12" rx="3" fill="black" />
  </svg>
);

const LeftIcon = () => (
  <svg width="40" height="53" viewBox="0 0 40 53" fill="none">
    <path
      d="M35 5L10 26.5L35 48"
      stroke="black"
      strokeWidth="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const RightIcon = () => (
  <svg width="40" height="53" viewBox="0 0 40 53" fill="none">
    <path
      d="M5 5L30 26.5L5 48"
      stroke="black"
      strokeWidth="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const PlayIcon = () => (
  <svg width="50" height="58" viewBox="0 0 50 58" fill="none">
    <path d="M5 5L45 29L5 53V5Z" fill="black" />
  </svg>
);

const CloseIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
    <path d="M6 6L42 42M42 6L6 42" stroke="white" strokeWidth="10" strokeLinecap="round" />
  </svg>
);

const CheckedIcon = () => (
  <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
    <circle cx="40" cy="40" r="36" fill="#14cc00" />
    <path
      d="M22 40L34 52L58 28"
      stroke="white"
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const UncheckedIcon = () => (
  <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
    <circle cx="40" cy="40" r="36" stroke="#ccc" strokeWidth="4" fill="none" />
    <path
      d="M22 40L34 52L58 28"
      stroke="#ccc"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// ============================================
// Message Icon (for Card)
// ============================================
export const MessageIcon = () => (
  <div className="size-[180px] bg-[#38aaff] rounded-2xl flex items-center justify-center">
    <svg width="100" height="80" viewBox="0 0 100 80" fill="none">
      <rect x="5" y="5" width="90" height="60" rx="8" stroke="white" strokeWidth="6" fill="none" />
      <path d="M10 15L50 45L90 15" stroke="white" strokeWidth="6" strokeLinecap="round" />
    </svg>
  </div>
);

// ============================================
// Demo/Usage Example
// ============================================
export function PedleDemo() {
  return (
    <div className="bg-[#0a1929] min-h-screen p-8 space-y-8">
      {/* Navigation Bar */}
      <NavigationBar />

      {/* Cards */}
      <div className="flex gap-4 flex-wrap">
        <Card title="Bericht van Jennifer" subtitle="1 dag geleden" icon={<MessageIcon />} />
      </div>

      {/* Agenda Rows */}
      <div className="space-y-4">
        <AgendaRow time="10:30" task="Medicijnen innemen" />
        <AgendaRow time="10:30" task="Medicijnen innemen" checked />
        <AgendaRow time="10:30" task="Medicijnen innemen" checked active />
      </div>
    </div>
  );
}

export default PedleDemo;
