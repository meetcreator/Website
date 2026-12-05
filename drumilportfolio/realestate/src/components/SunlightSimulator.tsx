import React from 'react';
import { useProjectStore } from '../store/useProjectStore';
import { Sun, Sparkles, Sunrise, Sunset, ShieldCheck } from 'lucide-react';

export const SunlightSimulator: React.FC = () => {
  const { sunlightHour, setSunlightHour } = useProjectStore();

  const getTimeLabel = (hour: number) => {
    if (hour === 6) return '06:00 AM — Sunrise (Brahma Muhurta / Morning Prana)';
    if (hour < 10) return `${hour < 10 ? '0' + hour : hour}:00 AM — Morning Gentle Sun (Eastern Facades)`;
    if (hour === 12) return '12:00 PM — Solar Zenith (High Overhead Illumination)';
    if (hour < 16) return `0${hour - 12}:00 PM — Afternoon Sun (South-Western Exposure)`;
    if (hour === 18) return '06:00 PM — Golden Hour & Sunset (Sunset Vista)';
    return `${hour > 12 ? '0' + (hour - 12) : hour}:00 ${hour >= 12 ? 'PM' : 'AM'}`;
  };

  const getKelvinTemp = (hour: number) => {
    if (hour <= 7 || hour >= 17) return '2,700K (Warm Amber Gold)';
    if (hour <= 9 || hour >= 15) return '4,000K (Natural Morning Sun)';
    return '5,800K (Bright Daylight Zenith)';
  };

  const getVastuEffect = (hour: number) => {
    if (hour <= 9) {
      return 'According to Vedic Vastu Shastra, gentle morning ultraviolet rays from the East promote positive vitality, longevity, and mental clarity for the master bungalows.';
    } else if (hour <= 14) {
      return 'Deep cantilever architectural fins and double-glazed low-E insulated glass block 85% of peak infrared thermal heat while flooding interiors with natural light.';
    } else {
      return 'Evening cross-ventilation breezes channeled from Vasna-Bhayli green canal corridors cool the private sky decks and west-facing garden pavilions.';
    }
  };

  return (
    <div className="glass-panel p-5 sm:p-6 rounded-2xl border border-amber-200/80 flex flex-col gap-5 text-slate-800 shadow-sm">
      
      {/* Title */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-700">
            <Sun className="w-5 h-5 animate-spin-slow" />
          </div>
          <div>
            <h3 className="font-serif font-bold text-base sm:text-lg text-slate-900">
              Dynamic Heliocentric Sunlight & Vastu Simulation
            </h3>
            <p className="text-xs text-slate-500">
              Interactive 6 AM to 6 PM Solar Vector Lighting Engine
            </p>
          </div>
        </div>

        <div className="px-3 py-1 rounded-full bg-amber-50 border border-amber-300 text-amber-900 text-xs font-mono font-bold flex items-center gap-1.5 shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-amber-600" />
          <span>{getKelvinTemp(sunlightHour)}</span>
        </div>
      </div>

      {/* Slider Controls */}
      <div className="flex flex-col gap-3">
        <div className="flex justify-between items-center text-xs">
          <span className="flex items-center gap-1.5 text-amber-800 font-bold">
            <Sunrise className="w-4 h-4 text-amber-600" />
            <span>06:00 AM (East)</span>
          </span>
          <span className="font-mono font-bold text-sm text-slate-900 px-3 py-0.5 rounded-lg bg-white border border-amber-300 shadow-xs">
            {sunlightHour > 12 ? `${sunlightHour - 12}:00 PM` : `${sunlightHour}:00 AM`}
          </span>
          <span className="flex items-center gap-1.5 text-amber-800 font-bold">
            <span>06:00 PM (West)</span>
            <Sunset className="w-4 h-4 text-amber-600" />
          </span>
        </div>

        {/* Time Slider */}
        <input
          type="range"
          min={6}
          max={18}
          step={1}
          value={sunlightHour}
          onChange={(e) => setSunlightHour(Number(e.target.value))}
          className="w-full h-3 bg-gradient-to-r from-amber-500 via-amber-300 to-amber-600 rounded-lg appearance-none cursor-pointer accent-amber-600 shadow-sm"
        />

        <div className="text-center text-xs font-bold text-amber-900 font-mono">
          {getTimeLabel(sunlightHour)}
        </div>
      </div>

      {/* Visual Simulation Display Box */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Dynamic Sun Arc Graphic */}
        <div className="relative h-40 rounded-xl bg-[#FAF8F5] border border-amber-200 p-3 flex flex-col justify-between overflow-hidden shadow-inner">
          <div className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">
            Solar Trajectory Arc Over Vadodara Coordinates (22.298°N)
          </div>

          {/* SVG Sun Arc */}
          <div className="relative w-full h-24 flex items-center justify-center">
            <svg viewBox="0 0 200 80" className="w-full h-full overflow-visible">
              <line x1="10" y1="70" x2="190" y2="70" stroke="#CBD5E1" strokeWidth="1.5" />
              <text x="15" y="78" fill="#B8860B" fontSize="8" fontWeight="bold">EAST (East Gates)</text>
              <text x="185" y="78" textAnchor="end" fill="#B8860B" fontSize="8" fontWeight="bold">WEST (Canal Vista)</text>

              {/* Sun Path Arc */}
              <path d="M 20 70 Q 100 0 180 70" fill="none" stroke="rgba(184,134,11,0.4)" strokeWidth="1.5" strokeDasharray="3,3" />

              {/* Sun Position */}
              {(() => {
                const angle = ((sunlightHour - 6) / 12) * Math.PI;
                const sunX = 100 - Math.cos(angle) * 80;
                const sunY = 70 - Math.sin(angle) * 60;
                return (
                  <g transform={`translate(${sunX}, ${sunY})`}>
                    <circle cx="0" cy="0" r="8" fill="#D97706" className="animate-pulse" />
                    <circle cx="0" cy="0" r="14" fill="none" stroke="#D97706" strokeWidth="1.2" strokeOpacity="0.5" />
                  </g>
                );
              })()}
            </svg>
          </div>

          <div className="flex justify-between text-[10px] text-slate-500 font-medium">
            <span>Orientation: 100% Vastu Aligned</span>
            <span>Shadow Angle: {Math.round(((sunlightHour - 6) / 12) * 180)}°</span>
          </div>
        </div>

        {/* Vastu Scientific Assessment */}
        <div className="p-3.5 rounded-xl border border-slate-200 bg-white flex flex-col justify-between gap-2 text-xs shadow-xs">
          <div>
            <div className="flex items-center gap-1.5 text-emerald-700 font-bold mb-1">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Vedic Vastu & Thermal Engineering Report</span>
            </div>
            <p className="text-slate-600 leading-relaxed text-[11px] font-medium">
              {getVastuEffect(sunlightHour)}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-500 font-medium">
            <span>Natural Daylighting Coverage: <strong className="text-slate-800">94% of Carpet Area</strong></span>
            <span className="text-emerald-700 font-bold">Zero Artificial Light Required by Day</span>
          </div>
        </div>

      </div>

    </div>
  );
};
