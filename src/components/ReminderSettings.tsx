import React from 'react';

interface ReminderSettingsProps {
  enabled: boolean;
  time: string;
  onUpdate: (settings: { enabled?: boolean; time?: string }) => void;
  onRequestPermission: () => Promise<boolean>;
}

const ReminderSettings: React.FC<ReminderSettingsProps> = ({ enabled, time, onUpdate, onRequestPermission }) => {
  const handleToggle = async () => {
    console.log('Toggle clicked, current enabled:', enabled);
    if (!enabled) {
      const granted = await onRequestPermission();
      if (!granted) {
        alert('Please allow notification permission in your browser settings to enable reminders.');
        return;
      }
    }
    onUpdate({ enabled: !enabled });
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm mt-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-bold text-gray-900 flex items-center gap-2">
            <span className="text-[#1D9E75]">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>
            </span>
            Daily Reminders
          </h3>
          <p className="text-gray-500 text-xs mt-1">Get notified to stay on track</p>
        </div>
        <button
          onClick={handleToggle}
          className={`
            relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ring-2 ring-offset-2 ring-transparent
            ${enabled ? 'bg-[#1D9E75]' : 'bg-gray-200'}
          `}
        >
          <span
            className={`
              inline-block h-4 w-4 transform rounded-full bg-white transition-transform
              ${enabled ? 'translate-x-6' : 'translate-x-1'}
            `}
          />
        </button>
      </div>

      <div className={`transition-all duration-300 ${enabled ? 'opacity-100' : 'opacity-40'}`}>
        <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-xl">
          <span className="text-gray-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          </span>
          <div className="flex-1">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">Reminder Time</label>
            <input
              type="time"
              value={time}
              disabled={!enabled}
              onChange={(e) => {
                console.log('Time input change:', e.target.value);
                onUpdate({ time: e.target.value });
              }}
              className="bg-transparent text-gray-900 font-bold outline-none w-full disabled:cursor-not-allowed"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReminderSettings;
