import React, { useState } from 'react';
import { useProjectStore } from '../store/useProjectStore';
import { ConstructionMilestone } from '../types';
import { Clock, CheckCircle2, Calendar, Camera, Eye } from 'lucide-react';

export const ConstructionTimeline: React.FC = () => {
  const { timeline, metadata } = useProjectStore();
  const [activePhotoModal, setActivePhotoModal] = useState<ConstructionMilestone | null>(null);

  const overallProgress = Math.round(
    timeline.reduce((acc, curr) => acc + curr.percent, 0) / timeline.length
  );

  return (
    <div className="w-full flex flex-col gap-6 text-slate-800">
      
      {/* Header */}
      <div className="glass-panel p-4 sm:p-5 rounded-2xl flex flex-wrap items-center justify-between gap-4 border border-amber-200/80 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-700">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-serif text-lg md:text-xl font-bold text-slate-900 tracking-wide">
              Engineering Milestones & Construction Live Log
            </h2>
            <p className="text-xs text-slate-500">
              RERA Compliant Progress Audit • Target Handover: {metadata.handoverDate}
            </p>
          </div>
        </div>

        {/* Overall Completion Gauge */}
        <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl border border-amber-200 shadow-sm">
          <div className="text-right">
            <span className="text-[10px] uppercase text-slate-500 font-semibold block">Total Construction Progress</span>
            <span className="text-lg font-bold text-emerald-700 font-mono">{overallProgress}% Executed</span>
          </div>
          <div className="w-12 h-12 rounded-full border-2 border-emerald-500 flex items-center justify-center font-serif font-black text-emerald-800 text-xs bg-emerald-50">
            {overallProgress}%
          </div>
        </div>
      </div>

      {/* Timeline Steps Card */}
      <div className="relative pl-6 sm:pl-8 border-l-2 border-amber-400/60 ml-3 sm:ml-6 flex flex-col gap-8 my-2">
        {timeline.map((item, idx) => {
          const isDone = item.status === 'Completed';
          const isInProgress = item.status === 'In Progress';

          return (
            <div key={item.id} className="relative group">
              
              {/* Timeline Node Icon on line */}
              <div className={`absolute -left-[31px] sm:-left-[39px] top-1.5 w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs transition-all ${
                isDone 
                  ? 'bg-emerald-600 border-emerald-500 text-white shadow-md shadow-emerald-600/30' 
                  : isInProgress 
                  ? 'bg-amber-500 border-amber-600 text-slate-950 animate-pulse shadow-md shadow-amber-500/40' 
                  : 'bg-white border-slate-300 text-slate-400'
              }`}>
                {isDone ? (
                  <CheckCircle2 className="w-4 h-4 stroke-[3]" />
                ) : (
                  <span className="font-bold">{idx + 1}</span>
                )}
              </div>

              {/* Milestone Card */}
              <div className="glass-panel p-4 sm:p-5 rounded-2xl border border-amber-200/80 hover:border-amber-400 transition-all grid grid-cols-1 md:grid-cols-12 gap-4 items-center shadow-sm">
                
                {/* Details */}
                <div className="md:col-span-8 flex flex-col gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase ${
                      isDone ? 'bg-emerald-50 text-emerald-700 border border-emerald-300' :
                      isInProgress ? 'bg-amber-50 text-amber-800 border border-amber-300' :
                      'bg-slate-100 text-slate-500'
                    }`}>
                      {item.status} ({item.percent}%)
                    </span>
                    <span className="flex items-center gap-1 text-[11px] text-slate-500 font-medium">
                      <Calendar className="w-3 h-3 text-amber-600" />
                      <span>{item.targetDate}</span>
                    </span>
                  </div>

                  <h3 className="font-serif text-base sm:text-lg font-bold text-slate-900">
                    {item.stage}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    {item.description}
                  </p>

                  {/* Progress Bar */}
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mt-1 border border-slate-200">
                    <div
                      style={{ width: `${item.percent}%` }}
                      className={`h-full rounded-full transition-all duration-500 ${
                        isDone ? 'bg-emerald-600' : 'bg-amber-500'
                      }`}
                    />
                  </div>
                </div>

                {/* Site Photographic Audit Preview */}
                <div 
                  onClick={() => setActivePhotoModal(item)}
                  className="md:col-span-4 relative h-36 rounded-xl overflow-hidden border border-slate-200 cursor-pointer group/img shadow-sm"
                >
                  <img
                    src={item.photoUrl}
                    alt={item.stage}
                    className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  
                  <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between text-[11px] text-amber-200 font-bold">
                    <span className="flex items-center gap-1">
                      <Camera className="w-3.5 h-3.5" />
                      <span>View Site Log</span>
                    </span>
                    <Eye className="w-3.5 h-3.5 text-white opacity-90" />
                  </div>
                </div>

              </div>

            </div>
          );
        })}
      </div>

      {/* Photo Lightbox Modal */}
      {activePhotoModal && (
        <div 
          onClick={() => setActivePhotoModal(null)}
          className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full bg-white rounded-2xl border border-amber-300 overflow-hidden shadow-2xl"
          >
            <div className="relative h-72 sm:h-96 w-full">
              <img
                src={activePhotoModal.photoUrl}
                alt={activePhotoModal.stage}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
              
              <div className="absolute top-4 right-4">
                <button
                  onClick={() => setActivePhotoModal(null)}
                  className="px-3 py-1 rounded-lg bg-black/70 text-white text-xs hover:bg-black font-semibold"
                >
                  Close
                </button>
              </div>

              <div className="absolute bottom-4 left-4 right-4 text-white">
                <div className="text-xs uppercase text-amber-300 font-bold tracking-wider mb-1">
                  Vadodara Site Inspection • {activePhotoModal.targetDate}
                </div>
                <h4 className="font-serif font-bold text-lg">{activePhotoModal.stage}</h4>
                <p className="text-xs text-slate-200 mt-1">{activePhotoModal.description}</p>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
