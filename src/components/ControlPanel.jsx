import React, { useState } from 'react';

const ControlPanel = ({ settings, updateSettings }) => {
  const [activeTab, setActiveTab] = useState('gradient');

  const gradients = [
    'bg-gradient-to-br from-pink-500 to-orange-400', 
    'bg-gradient-to-br from-blue-400 to-indigo-600', 
    'bg-gradient-to-br from-green-400 to-emerald-600',
    'bg-gradient-to-br from-purple-500 to-indigo-500',
    'bg-gradient-to-br from-yellow-400 to-orange-500',
    'bg-gradient-to-br from-gray-700 to-gray-900',
    'bg-gradient-to-r from-slate-900 to-slate-700',
    'bg-gradient-to-r from-rose-400 to-red-500',
  ];

  const solidColors = [
    '#000000', '#ffffff', '#f3f4f6', '#9ca3af', '#4b5563',
    '#ef4444', '#f97316', '#f59e0b', '#84cc16', '#10b981',
    '#06b6d4', '#3b82f6', '#6366f1', '#8b5cf6', '#d946ef',
    '#f43f5e'
  ];

  const images = [
    // Abstract & Gradients
    'url("https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=1000&auto=format&fit=crop")',
    'url("https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=1000&auto=format&fit=crop")',
    'url("https://images.unsplash.com/photo-1557682250-33bd709cbe85?q=80&w=1000&auto=format&fit=crop")',
    'url("https://images.unsplash.com/photo-1557682224-5b8590cd9ec5?q=80&w=1000&auto=format&fit=crop")',
    
    // Textures & Patterns
    'url("https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=1000&auto=format&fit=crop")',
    'url("https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop")',
    'url("https://images.unsplash.com/photo-1604076913837-52ab5629fba9?q=80&w=1000&auto=format&fit=crop")',
    'url("https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1000&auto=format&fit=crop")',
    
    // Nature & Scenery
    'url("https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1000&auto=format&fit=crop")',
    'url("https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=1000&auto=format&fit=crop")',
    'url("https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=1000&auto=format&fit=crop")',
    'url("https://images.unsplash.com/photo-1534067783741-51417aa27791?q=80&w=1000&auto=format&fit=crop")',
    
    // Artistic
    'url("https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=1000&auto=format&fit=crop")',
    'url("https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=1000&auto=format&fit=crop")',
    'url("https://images.unsplash.com/photo-1502014822147-1aed80613797?q=80&w=1000&auto=format&fit=crop")',
  ];

  return (
    <div className="w-80 bg-white border-l-2 border-black h-full overflow-y-auto flex flex-col gap-6 p-6 z-20">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-black text-black uppercase tracking-tight">Settings</h2>
      </div>
      
      <div className="space-y-8">
        {/* Background */}
        <div>
          <label className="block text-xs font-bold text-black uppercase tracking-wider mb-3">Background</label>
          
          {/* Tabs */}
          <div className="flex p-1 border-2 border-black rounded-lg mb-4 gap-1">
            {['gradient', 'solid', 'image'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-2 text-xs font-bold uppercase rounded-md transition-all ${
                  activeTab === tab 
                    ? 'bg-black text-white' 
                    : 'text-black hover:bg-gray-100'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-5 gap-3">
            {activeTab === 'gradient' && gradients.map((bg, idx) => (
              <button
                key={idx}
                className={`w-10 h-10 rounded-lg ${bg} ${settings.background === bg ? 'border-2 border-black ring-0' : 'border-2 border-transparent hover:border-black'} transition-all`}
                onClick={() => updateSettings({ ...settings, background: bg })}
              />
            ))}

            {activeTab === 'solid' && solidColors.map((color, idx) => (
              <button
                key={idx}
                className={`w-10 h-10 rounded-lg ${settings.background === color ? 'border-2 border-black ring-0' : 'border-2 border-transparent hover:border-black'} transition-all`}
                style={{ backgroundColor: color }}
                onClick={() => updateSettings({ ...settings, background: color })}
              />
            ))}

            {activeTab === 'image' && images.map((img, idx) => (
              <button
                key={idx}
                className={`w-10 h-10 rounded-lg bg-cover bg-center ${settings.background === img ? 'border-2 border-black ring-0' : 'border-2 border-transparent hover:border-black'} transition-all`}
                style={{ backgroundImage: img }}
                onClick={() => updateSettings({ ...settings, background: img })}
              />
            ))}
          </div>
        </div>

        {/* Padding */}
        <div>
          <div className="flex justify-between mb-3">
            <label className="text-xs font-bold text-black uppercase tracking-wider">Padding</label>
            <span className="text-xs font-bold text-black bg-gray-100 border-2 border-black px-2 py-1 rounded-md min-w-[3rem] text-center">{settings.padding}px</span>
          </div>
          <input
            type="range"
            min="0"
            max="120"
            value={settings.padding}
            onChange={(e) => updateSettings({ ...settings, padding: parseInt(e.target.value) })}
            className="w-full h-4 bg-gray-200 rounded-full appearance-none cursor-pointer border-2 border-black accent-black"
          />
        </div>

        {/* Border Radius */}
        <div>
          <div className="flex justify-between mb-3">
            <label className="text-xs font-bold text-black uppercase tracking-wider">Roundness</label>
            <span className="text-xs font-bold text-black bg-gray-100 border-2 border-black px-2 py-1 rounded-md min-w-[3rem] text-center">{settings.borderRadius}px</span>
          </div>
          <input
            type="range"
            min="0"
            max="60"
            value={settings.borderRadius}
            onChange={(e) => updateSettings({ ...settings, borderRadius: parseInt(e.target.value) })}
            className="w-full h-4 bg-gray-200 rounded-full appearance-none cursor-pointer border-2 border-black accent-black"
          />
        </div>

        {/* Shadow */}
        <div>
          <label className="block text-xs font-bold text-black uppercase tracking-wider mb-3">Shadow</label>
          <div className="relative">
            <select
              value={settings.shadow}
              onChange={(e) => updateSettings({ ...settings, shadow: e.target.value })}
              className="w-full p-3 bg-white border-2 border-black rounded-lg text-sm font-bold text-black focus:outline-none appearance-none transition-all hover:bg-gray-50"
            >
              <option value="none">None</option>
              <option value="shadow-sm">Small</option>
              <option value="shadow-md">Medium</option>
              <option value="shadow-lg">Large</option>
              <option value="shadow-xl">Extra Large</option>
              <option value="shadow-2xl">Huge</option>
            </select>
            <div className="absolute right-3 top-3.5 pointer-events-none text-black">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ControlPanel;