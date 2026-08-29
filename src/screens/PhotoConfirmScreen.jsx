import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, RotateCcw, Check, Zap } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function PhotoConfirmScreen({ onBack, onConfirmed }) {
  const { t } = useTranslation('courier');
  const [captured, setCaptured] = useState(false);
  const [flash, setFlash] = useState(false);

  const shoot = () => {
    setFlash(true);
    setTimeout(() => setFlash(false), 150);
    setTimeout(() => setCaptured(true), 200);
  };

  const retake = () => setCaptured(false);

  return (
    <div className="h-full bg-black relative overflow-hidden">
      {/* Flash overlay */}
      <AnimatePresence>
        {flash && (
          <motion.div
            initial={{ opacity: 0.8 }}
            animate={{ opacity: 0 }}
            className="absolute inset-0 bg-white z-50"
          />
        )}
      </AnimatePresence>

      {/* Top bar */}
      <div className="absolute top-0 inset-x-0 z-30 pt-14 px-4">
        <div className="flex items-center justify-between">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-white/10 backdrop-blur flex items-center justify-center"
          >
            <X size={20} className="text-white" />
          </button>
          <div className="text-white text-sm font-semibold">
            {captured ? t('photoScreen.reviewPhoto') : t('photoScreen.photoAtRecipient')}
          </div>
          <div className="w-10 h-10" />
        </div>
      </div>

      {/* Viewfinder / captured photo */}
      <div className="absolute inset-0 flex items-center justify-center">
        <AnimatePresence mode="wait">
          {!captured ? (
            <motion.div
              key="viewfinder"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0"
            >
              {/* Fake camera view — "package on doorstep" */}
              <div
                className="absolute inset-0"
                style={{
                  background: `
                    radial-gradient(ellipse at 50% 70%, #4a3428 0%, #1a1108 60%),
                    linear-gradient(180deg, #2a1e14 0%, #0a0603 100%)
                  `
                }}
              />
              {/* fake package silhouette in center */}
              <div className="absolute left-1/2 top-[55%] -translate-x-1/2 -translate-y-1/2">
                <div className="w-40 h-32 bg-gradient-to-b from-[#c9a276] to-[#8b6f4c] rounded shadow-2xl relative">
                  <div className="absolute top-1/2 left-0 right-0 h-1 bg-[#6b5238]/40" />
                  <div className="absolute top-0 bottom-0 left-1/2 w-1 bg-[#6b5238]/40 -translate-x-1/2" />
                </div>
                {/* "doorstep" line */}
                <div className="mt-2 h-2 bg-gradient-to-b from-[#3a2a1c] to-transparent" />
              </div>

              {/* Focus frame */}
              <div className="absolute inset-8 top-24 bottom-40 border-2 border-white/30 rounded-3xl" />

              {/* Hint */}
              <div className="absolute top-24 inset-x-0 text-center px-8">
                <div className="inline-flex items-center gap-2 rounded-full bg-black/50 backdrop-blur px-3 py-1.5">
                  <Zap size={12} className="text-brand" />
                  <span className="text-white text-[11px]">{t('photoScreen.hint')}</span>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="captured"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-0"
            >
              {/* Same image but "captured" look */}
              <div
                className="absolute inset-0"
                style={{
                  background: `
                    radial-gradient(ellipse at 50% 70%, #4a3428 0%, #1a1108 60%),
                    linear-gradient(180deg, #2a1e14 0%, #0a0603 100%)
                  `
                }}
              />
              <div className="absolute left-1/2 top-[55%] -translate-x-1/2 -translate-y-1/2">
                <div className="w-40 h-32 bg-gradient-to-b from-[#c9a276] to-[#8b6f4c] rounded shadow-2xl relative">
                  <div className="absolute top-1/2 left-0 right-0 h-1 bg-[#6b5238]/40" />
                  <div className="absolute top-0 bottom-0 left-1/2 w-1 bg-[#6b5238]/40 -translate-x-1/2" />
                </div>
                <div className="mt-2 h-2 bg-gradient-to-b from-[#3a2a1c] to-transparent" />
              </div>

              {/* Photo metadata overlay */}
              <div className="absolute top-24 left-4 right-4 flex items-center justify-between">
                <div className="rounded-full bg-black/60 backdrop-blur px-3 py-1.5 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-state-success" />
                  <span className="text-white text-[10px] font-mono">
                    {new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                  <span className="text-white/50 text-[10px]">·</span>
                  <span className="text-white text-[10px] font-mono">42.87°N 74.57°E</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom controls */}
      <div className="absolute bottom-0 inset-x-0 pb-8 z-30">
        <AnimatePresence mode="wait">
          {!captured ? (
            <motion.div
              key="shoot"
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              className="flex items-center justify-center gap-8"
            >
              {/* Placeholder to balance layout */}
              <div className="w-12 h-12" />

              {/* Shutter */}
              <button
                onClick={shoot}
                className="w-20 h-20 rounded-full bg-white flex items-center justify-center shadow-2xl active:scale-95 transition-transform"
              >
                <div className="w-16 h-16 rounded-full border-4 border-black" />
              </button>

              {/* Flip camera */}
              <button className="w-12 h-12 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
                <RotateCcw size={18} className="text-white" />
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="confirm"
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="px-5"
            >
              <div className="flex gap-3">
                <button
                  onClick={retake}
                  className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur text-white flex items-center justify-center"
                >
                  <RotateCcw size={20} />
                </button>
                <button
                  onClick={onConfirmed}
                  className="flex-1 h-14 rounded-2xl bg-brand text-ink font-bold text-base flex items-center justify-center gap-2"
                >
                  <Check size={20} />
                  {t('photoScreen.useThisPhoto')}
                </button>
              </div>
              <div className="text-center mt-3 text-[11px] text-white/50">
                {t('photoScreen.geoNote')}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
