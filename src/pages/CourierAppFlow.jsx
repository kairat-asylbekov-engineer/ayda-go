import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Play, RotateCcw } from 'lucide-react';
import PhoneFrame from '../components/PhoneFrame';
import LanguageSwitcher from '../components/LanguageSwitcher';
import HomeScreen from '../screens/HomeScreen';
import StationsMapScreen from '../screens/StationsMapScreen';
import QRScanScreen from '../screens/QRScanScreen';
import BatteryExchangeScreen from '../screens/BatteryExchangeScreen';

// Screens in the flow
const SCREENS = {
  home: HomeScreen,
  stations: StationsMapScreen,
  scan: QRScanScreen,
  exchange: BatteryExchangeScreen,
};

const SCREEN_KEYS = ['home', 'stations', 'scan', 'exchange'];

export default function CourierAppFlow() {
  const { t } = useTranslation('courier');
  const [screen, setScreen] = useState('home');
  const [selectedStation, setSelectedStation] = useState(null);

  const navigate = (target, data) => {
    if (target === 'stations') setScreen('stations');
    else if (target === 'scan') {
      setSelectedStation(data);
      setScreen('scan');
    }
  };

  const goHome = () => setScreen('home');
  const goStations = () => setScreen('stations');
  const goExchange = () => setScreen('exchange');

  const Screen = SCREENS[screen];
  const meta = { title: t(`flow.screens.${screen}.title`), desc: t(`flow.screens.${screen}.desc`) };

  const screenProps = {
    home: { onNavigate: navigate },
    stations: { onNavigate: navigate, onBack: goHome },
    scan: { onBack: goStations, onScanned: goExchange },
    exchange: { onBack: goStations, onDone: goHome, stationId: selectedStation },
  }[screen];

  return (
    <div className="min-h-screen bg-surface-soft">
      {/* Header */}
      <div className="bg-white border-b border-surface-border sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/" className="w-9 h-9 rounded-xl bg-surface-soft hover:bg-brand-bg flex items-center justify-center transition-colors">
              <ArrowLeft size={16} className="text-ink" />
            </Link>
            <div>
              <div className="text-[11px] font-semibold text-ink-light uppercase tracking-wider">{t('flow.headerTag')}</div>
              <div className="text-sm font-semibold text-ink">{t('flow.headerTitle')}</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <img src="/logo.png" alt="" className="h-9" />
          </div>
        </div>
      </div>

      {/* Main content: phone + side panel */}
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-8 lg:gap-12 items-start">
        {/* Left: screen info */}
        <div className="lg:pt-16 lg:text-right order-2 lg:order-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={screen}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-brand-bg border border-brand/30 px-3 py-1 mb-3">
                <span className="text-[11px] font-semibold text-ink uppercase tracking-wider">
                  {t('flow.screenCounter', { current: Object.keys(SCREENS).indexOf(screen) + 1, total: Object.keys(SCREENS).length })}
                </span>
              </div>
              <h2 className="text-3xl font-bold text-ink mb-3">{meta.title}</h2>
              <p className="text-ink-medium leading-relaxed max-w-md lg:ml-auto">
                {meta.desc}
              </p>

              {/* Flow steps navigator */}
              <div className="mt-8 space-y-2 max-w-sm lg:ml-auto">
                {SCREEN_KEYS.map((key, i) => (
                  <button
                    key={key}
                    onClick={() => setScreen(key)}
                    className={`w-full flex items-center gap-3 p-3 rounded-2xl border transition-all text-left ${
                      screen === key
                        ? 'bg-ink text-white border-ink'
                        : 'bg-white border-surface-border hover:border-brand'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${
                      screen === key ? 'bg-brand text-ink' : 'bg-surface-soft text-ink'
                    }`}>
                      {i + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className={`text-sm font-semibold ${screen === key ? 'text-white' : 'text-ink'}`}>
                        {t(`flow.screens.${key}.title`)}
                      </div>
                      <div className={`text-xs truncate ${screen === key ? 'text-white/60' : 'text-ink-medium'}`}>
                        {t(`flow.screens.${key}.desc`)}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Center: phone */}
        <div className="flex justify-center order-1 lg:order-2">
          <PhoneFrame>
            <AnimatePresence mode="wait">
              <motion.div
                key={screen}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="h-full"
              >
                <Screen {...screenProps} />
              </motion.div>
            </AnimatePresence>
          </PhoneFrame>
        </div>

        {/* Right: tips */}
        <div className="lg:pt-16 order-3">
          <div className="rounded-3xl bg-white border border-surface-border p-5 max-w-sm">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-brand-bg flex items-center justify-center">
                <Play size={14} className="text-brand-dark" fill="currentColor" />
              </div>
              <div className="text-sm font-semibold text-ink">{t('flow.howToDemo')}</div>
            </div>
            <ul className="space-y-2 text-sm text-ink-medium">
              {t('flow.steps', { returnObjects: true }).map((step, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-brand-dark font-bold">{i + 1}.</span>
                  {step}
                </li>
              ))}
            </ul>
            <button
              onClick={() => setScreen('home')}
              className="mt-4 w-full py-2.5 rounded-xl border border-surface-border text-sm font-semibold text-ink hover:bg-surface-soft transition-colors flex items-center justify-center gap-2"
            >
              <RotateCcw size={14} />
              {t('flow.restart')}
            </button>
          </div>

          <div className="mt-4 rounded-3xl bg-ink text-white p-5 max-w-sm">
            <div className="text-[11px] uppercase tracking-wider text-brand font-semibold mb-2">{t('flow.keyMechanicLabel')}</div>
            <div className="text-sm font-semibold mb-2">{t('flow.keyMechanicTitle')}</div>
            <div className="text-xs text-white/70 leading-relaxed">
              {t('flow.keyMechanicText')}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
