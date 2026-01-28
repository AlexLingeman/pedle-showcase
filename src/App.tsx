import { useState } from 'react';
import {
  NavigationBar,
  BottomBarButton,
  Card,
  AgendaRow,
  MessageIcon,
} from './components/PedleDesignSystem';

// Section wrapper component
function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-12">
      <h2 className="text-2xl font-semibold text-white mb-6 border-b border-gray-700 pb-2">
        {title}
      </h2>
      {children}
    </section>
  );
}

// Icons for standalone buttons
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

const PlusIcon = () => (
  <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
    <rect x="24" y="0" width="12" height="60" rx="3" fill="black" />
    <rect x="0" y="24" width="60" height="12" rx="3" fill="black" />
  </svg>
);

const MinusIcon = () => <div className="w-[60px] h-[12px] bg-black rounded-[3px]" />;

const RecordIcon = () => <div className="size-[43px] bg-black rounded-[25px]" />;

// Calendar Icon for cards
const CalendarIcon = () => (
  <div className="size-[180px] bg-white rounded-2xl flex flex-col items-center justify-center">
    <span className="text-[#0f2a40] font-semibold text-lg">Donderdag</span>
    <span className="text-[#0f2a40] font-bold text-5xl">12</span>
    <span className="text-[#0f2a40] text-sm">december 2026</span>
    <span className="bg-[#ffe600] text-black text-xs px-2 py-1 rounded mt-1">2 afspraken</span>
  </div>
);

// Home Icon for cards
const HomeIcon = () => (
  <div className="size-[180px] bg-white rounded-2xl flex flex-col items-center justify-center gap-2">
    <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#0f2a40" strokeWidth="2">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
    <span className="text-[#0f2a40] font-semibold">Huis</span>
  </div>
);

function App() {
  const [agendaItems, setAgendaItems] = useState([
    { id: 1, time: '08:00', task: 'Ontbijt nemen', checked: true },
    { id: 2, time: '10:30', task: 'Medicijnen innemen', checked: false },
    { id: 3, time: '12:00', task: 'Lunch met familie', checked: false },
    { id: 4, time: '15:00', task: 'Wandelen in het park', checked: false },
    { id: 5, time: '18:00', task: 'Avondeten', checked: false },
  ]);

  const [activeAgenda, setActiveAgenda] = useState<number | null>(null);

  const toggleAgenda = (id: number) => {
    setAgendaItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
    setActiveAgenda(id);
    setTimeout(() => setActiveAgenda(null), 300);
  };

  return (
    <div className="bg-[#0a1929] min-h-screen">
      {/* Header */}
      <header className="bg-[#0f2a40] p-8 border-b border-gray-700">
        <h1 className="text-4xl font-bold text-white font-['Lexend',sans-serif]">
          Pedle Design System
        </h1>
        <p className="text-gray-400 mt-2">
          Component showcase from Figma design
        </p>
      </header>

      {/* Main content */}
      <main className="p-8 max-w-[1920px] mx-auto">
        {/* Navigation Bar Section */}
        <Section title="Navigation Bar">
          <p className="text-gray-400 mb-4">
            Full-width navigation bar with all control buttons. Click buttons to
            see hover/active states.
          </p>
          <div className="overflow-x-auto rounded-lg">
            <NavigationBar
              onMute={() => console.log('Mute clicked')}
              onRecord={() => console.log('Record clicked')}
              onSettings={() => console.log('Settings clicked')}
              onMinus={() => console.log('Minus clicked')}
              onPlus={() => console.log('Plus clicked')}
              onLeft={() => console.log('Left clicked')}
              onRight={() => console.log('Right clicked')}
              onPlay={() => console.log('Play clicked')}
              onClose={() => console.log('Close clicked')}
            />
          </div>
        </Section>

        {/* Bottom Bar Buttons Section */}
        <Section title="Bottom Bar Buttons">
          <p className="text-gray-400 mb-4">
            Individual button variants with different colors for different
            actions.
          </p>
          <div className="flex flex-wrap gap-6 items-center">
            <div className="flex flex-col items-center gap-2">
              <BottomBarButton variant="default" icon={<PlusIcon />} />
              <span className="text-gray-400 text-sm">Default</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <BottomBarButton variant="default" icon={<MinusIcon />} />
              <span className="text-gray-400 text-sm">Minus</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <BottomBarButton variant="mute" icon={<RecordIcon />} />
              <span className="text-gray-400 text-sm">Mute (Yellow)</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <BottomBarButton variant="record" icon={<RecordIcon />} />
              <span className="text-gray-400 text-sm">Record (Blue)</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <BottomBarButton variant="play" icon={<PlayIcon />} />
              <span className="text-gray-400 text-sm">Play (Green)</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <BottomBarButton variant="close" icon={<CloseIcon />} />
              <span className="text-gray-400 text-sm">Close (Red)</span>
            </div>
          </div>
        </Section>

        {/* Cards Section */}
        <Section title="Cards">
          <p className="text-gray-400 mb-4">
            Message and notification cards with icons. Used for displaying
            messages, calendar events, and contacts.
          </p>
          <div className="flex flex-wrap gap-6">
            <Card
              title="Bericht van Jennifer"
              subtitle="1 dag geleden"
              icon={<MessageIcon />}
            />
            <Card
              title="Donderdag"
              subtitle="12 december"
              icon={<CalendarIcon />}
            />
            <Card title="2 Berichten" icon={<MessageIcon />} />
            <Card title="Huis" icon={<HomeIcon />} />
          </div>
        </Section>

        {/* Agenda Rows Section */}
        <Section title="Agenda Rows">
          <p className="text-gray-400 mb-4">
            Task list items with checkboxes. Click to toggle the checked state.
            Active state shows briefly when clicked.
          </p>
          <div className="space-y-4 max-w-[1080px]">
            {agendaItems.map((item) => (
              <AgendaRow
                key={item.id}
                time={item.time}
                task={item.task}
                checked={item.checked}
                active={activeAgenda === item.id}
                onToggle={() => toggleAgenda(item.id)}
              />
            ))}
          </div>
        </Section>

        {/* States Demo Section */}
        <Section title="Agenda Row States">
          <p className="text-gray-400 mb-4">
            Different states of the agenda row component.
          </p>
          <div className="space-y-4 max-w-[1080px]">
            <div>
              <span className="text-gray-500 text-sm mb-2 block">Unchecked</span>
              <AgendaRow time="10:30" task="Medicijnen innemen" checked={false} />
            </div>
            <div>
              <span className="text-gray-500 text-sm mb-2 block">Checked</span>
              <AgendaRow time="10:30" task="Medicijnen innemen" checked={true} />
            </div>
            <div>
              <span className="text-gray-500 text-sm mb-2 block">
                Active + Checked (Yellow background)
              </span>
              <AgendaRow
                time="10:30"
                task="Medicijnen innemen"
                checked={true}
                active={true}
              />
            </div>
          </div>
        </Section>

        {/* Color Palette */}
        <Section title="Color Palette">
          <p className="text-gray-400 mb-4">Design system colors.</p>
          <div className="flex flex-wrap gap-4">
            {[
              { name: 'Dark Blue', color: '#0f2a40' },
              { name: 'Card Background', color: '#203854' },
              { name: 'Yellow (Mute)', color: '#ffe600' },
              { name: 'Blue (Record)', color: '#38aaff' },
              { name: 'Green (Play)', color: '#14cc00' },
              { name: 'Red (Close)', color: '#ff0000' },
              { name: 'White', color: '#ffffff' },
            ].map((c) => (
              <div key={c.name} className="flex flex-col items-center gap-2">
                <div
                  className="size-16 rounded-lg border border-gray-600"
                  style={{ backgroundColor: c.color }}
                />
                <span className="text-gray-400 text-sm">{c.name}</span>
                <span className="text-gray-500 text-xs">{c.color}</span>
              </div>
            ))}
          </div>
        </Section>
      </main>

      {/* Footer */}
      <footer className="bg-[#0f2a40] p-6 text-center text-gray-500 border-t border-gray-700">
        <p>
          Generated from{' '}
          <a
            href="https://www.figma.com/design/4Zj18uPZq0Nr7vZHTbiMIf/Pedle-Design-System"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#38aaff] hover:underline"
          >
            Figma Design
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;
