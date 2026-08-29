import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Zap } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function QRScanScreen({ onBack, onScanned }) {
  const { t } = useTranslation('courier');
  const [scanned, setScanned] = useState(false);

  // Auto-scan simulation after 2s to make demo fluid
  useEffect(() => {
    const t = setTimeout(() => setScanned(true), 2200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (scanned) {
      const t = setTimeout(() => onScanned?.(), 700);
      return () => clearTimeout(t);
    }
  }, [scanned, onScanned]);

  return (
    <div className="h-full bg-ink relative overflow-hidden">
      {/* Fake camera view */}
      <div className="absolute inset-0" style={{
        background: 'radial-gradient(ellipse at center, #2a2a2a 0%, #0a0a0a 100%)'
      }} />

      {/* Top bar */}
      <div className="absolute top-0 inset-x-0 z-20 pt-14 px-4">
        <div className="flex items-center justify-between">
          <button onClick={onBack} className="w-10 h-10 rounded-full bg-white/10 backdrop-blur flex items-center justify-center">
            <X size={20} className="text-white" />
          </button>
          <div className="text-white/80 text-sm font-semibold">{t('qrScreen.title')}</div>
          <div className="w-10 h-10" />
        </div>
      </div>

      {/* Dark overlay with hole */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative w-64 h-64">
          {/* Corner brackets */}
          <Corner pos="tl" scanned={scanned} />
          <Corner pos="tr" scanned={scanned} />
          <Corner pos="bl" scanned={scanned} />
          <Corner pos="br" scanned={scanned} />

          {/* Fake QR silhouette */}
          <AnimatePresence>
            {!scanned && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 0.35, scale: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-6 grid grid-cols-8 grid-rows-8 gap-0.5"
              >
                {Array.from({ length: 64 }).map((_, i) => {
                  // Predictable "QR look"
                  const on = (i * 7 + Math.floor(i / 8) * 3) % 5 > 1;
                  return <div key={i} className={on ? 'bg-white/70' : 'bg-transparent'} />;
                })}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Scan line */}
          <AnimatePresence>
            {!scanned && (
              <motion.div
                initial={{ y: 0 }}
                animate={{ y: 240 }}
                transition={{ duration: 1.6, repeat: Infinity, repeatType: 'reverse', ease: 'linear' }}
                className="absolute left-0 right-0 h-0.5 bg-brand shadow-[0_0_20px_rgba(245,202,73,0.8)]"
              />
            )}
          </AnimatePresence>

          {/* Success check */}
          <AnimatePresence>
            {scanned && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div className="w-20 h-20 rounded-full bg-state-success flex items-center justify-center">
                  <motion.svg
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.3, delay: 0.15 }}
                    width="40" height="40" viewBox="0 0 24 24" fill="none"
                  >
                    <motion.path
                      d="M5 12l5 5L20 7"
                      stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.4, delay: 0.15 }}
                    />
                  </motion.svg>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom hint */}
      <div className="absolute bottom-0 inset-x-0 pb-12 px-8 z-20">
        <AnimatePresence mode="wait">
          {!scanned ? (
            <motion.div key="hint" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-center">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur px-4 py-2 mb-3">
                <Zap size={14} className="text-brand" />
                <span className="text-white text-xs font-semibold">{t('qrScreen.stationName')}</span>
              </div>
              <div className="text-white/70 text-sm">
                {t('qrScreen.hint')}
              </div>
            </motion.div>
          ) : (
            <motion.div key="success" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-center">
              <div className="text-white text-lg font-semibold mb-1">{t('qrScreen.stationDetected')}</div>
              <div className="text-white/60 text-xs">{t('qrScreen.checkingCells')}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function Corner({ pos, scanned }) {
  const base = 'absolute w-8 h-8 border-brand transition-all duration-300';
  const map = {
    tl: 'top-0 left-0 border-t-4 border-l-4 rounded-tl-2xl',
    tr: 'top-0 right-0 border-t-4 border-r-4 rounded-tr-2xl',
    bl: 'bottom-0 left-0 border-b-4 border-l-4 rounded-bl-2xl',
    br: 'bottom-0 right-0 border-b-4 border-r-4 rounded-br-2xl',
  };
  return (
    <div
      className={`${base} ${map[pos]}`}
      style={{ borderColor: scanned ? '#27ae60' : '#f5ca49' }}
    />
  );
}
