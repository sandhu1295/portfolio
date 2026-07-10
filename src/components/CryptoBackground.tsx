"use client";

import { memo } from "react";

const EthLogo = () => (
  <svg viewBox="0 0 256 417" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M127.961 0l-2.795 9.5v275.668l2.795 2.79 127.962-75.638z" fill="currentColor" fillOpacity="0.6"/>
    <path d="M127.962 0L0 212.32l127.962 75.639V154.158z" fill="currentColor" fillOpacity="0.8"/>
    <path d="M127.961 312.187l-1.575 1.92v98.199l1.575 4.6L256 236.587z" fill="currentColor" fillOpacity="0.6"/>
    <path d="M127.962 416.905v-104.72L0 236.585z" fill="currentColor" fillOpacity="0.8"/>
  </svg>
);

const BtcLogo = () => (
  <svg viewBox="0 0 256 256" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="128" cy="128" r="120" stroke="currentColor" strokeWidth="12" fill="none" fillOpacity="0.3"/>
    <path d="M155 112c2.2-14.6-8.9-22.5-24.1-27.8l4.9-19.9-12.1-3-4.8 19.3c-3.2-.8-6.4-1.5-9.7-2.3l4.8-19.4-12.1-3-5 19.9c-2.6-.6-5.2-1.2-7.7-1.8l0-0.1-16.7-4.2-3.2 13.1s8.9 2 8.7 2.2c4.9 1.2 5.8 4.5 5.6 7.1l-5.6 22.5c.3 0.1 0.8 0.2 1.2 0.3h-1.2l-7.9 31.5c-.6 1.5-2.1 3.7-5.5 2.9 0.2 0.2-8.7-2.2-8.7-2.2l-6 14.1 15.8 3.9c2.9 0.7 5.8 1.5 8.6 2.2l-5 20 12.1 3 5-19.9c3.3 0.9 6.5 1.7 9.7 2.5l-4.9 19.8 12.1 3 5-19.9c20.5 3.9 35.9 2.3 42.4-16.1 5.2-14.8-0.3-23.4-11-28.9 7.8-1.8 13.7-6.9 15.3-17.5zm-27.4 38.1c-3.7 14.9-28.8 6.8-36.9 4.8l6.6-26.4c8.1 2 34.3 6 30.3 21.6zm3.7-38.3c-3.4 13.5-24.3 6.6-31.1 4.9l6-24c6.8 1.7 29.1 4.9 25.1 19.1z" fill="currentColor"/>
  </svg>
);

const SolLogo = () => (
  <svg viewBox="0 0 256 256" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M64.6 163.2h127.6l-25.1-25.1H64.6v25.1z" fill="currentColor" fillOpacity="0.6"/>
    <path d="M191.3 92.8H63.7l25.1 25.1h102.5V92.8z" fill="currentColor" fillOpacity="0.8"/>
    <path d="M116.3 128l25.1-25.1h-50.2L66.1 128l25.1 25.1h50.2L116.3 128z" fill="currentColor"/>
  </svg>
);

const UsdtLogo = () => (
  <svg viewBox="0 0 256 256" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="128" cy="128" r="120" stroke="currentColor" strokeWidth="12" fill="none" fillOpacity="0.3"/>
    <path d="M145.6 118.4v-10.7h32.3V85.3H78.1v22.4h32.3v10.7c-27.7 1.3-48.5 7.6-48.5 15.1 0 8.5 24.7 15.4 55.1 15.4s55.1-6.9 55.1-15.4c0-7.5-20.8-13.8-48.5-15.1zm-28.6 25.4c-21.8 0-39.5-4.6-39.5-10.3s17.7-10.3 39.5-10.3 39.5 4.6 39.5 10.3-17.7 10.3-39.5 10.3z" fill="currentColor"/>
    <path d="M110.4 147.2v22h35.2v-22h15.5v37.5H94.9v-37.5h15.5z" fill="currentColor" fillOpacity="0.6"/>
  </svg>
);

const DogeLogo = () => (
  <svg viewBox="0 0 256 256" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="128" cy="128" r="120" stroke="currentColor" strokeWidth="12" fill="none" fillOpacity="0.3"/>
    <path d="M104 88h72v16h-28v72h-16v-72h-28V88z" fill="currentColor"/>
  </svg>
);

const MaticLogo = () => (
  <svg viewBox="0 0 256 256" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M128 224l-56.6-32.7V126L128 93.3 184.6 126v65.3L128 224z" stroke="currentColor" strokeWidth="10" fill="none" fillOpacity="0.3"/>
    <path d="M128 93.3l-56.6-32.7V38L128 5.3 184.6 38v22.6L128 93.3z" stroke="currentColor" strokeWidth="10" fill="none" fillOpacity="0.5"/>
    <path d="M62 138.7L5.4 106V60.7L62 93.3v45.4z" stroke="currentColor" strokeWidth="10" fill="none" fillOpacity="0.3"/>
    <path d="M194 138.7l56.6-32.7V60.7L194 93.3v45.4z" stroke="currentColor" strokeWidth="10" fill="none" fillOpacity="0.3"/>
  </svg>
);

const AvaxLogo = () => (
  <svg viewBox="0 0 256 256" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M128 20L20 180h84L128 96l24 84h84L128 20z" fill="currentColor" fillOpacity="0.6"/>
  </svg>
);

const LinkLogo = () => (
  <svg viewBox="0 0 256 256" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M127.8 168.5l-44.6-25.7c-3.2-1.9-5.2-5.3-5.2-9.1V82.3c0-3.8 2-7.2 5.2-9.1l44.6-25.7c3.2-1.9 7.2-1.9 10.4 0l44.6 25.7c3.2 1.9 5.2 5.3 5.2 9.1v51.4c0 3.8-2 7.2-5.2 9.1l-44.6 25.7c-3.2 1.9-7.2 1.9-10.4 0z" stroke="currentColor" strokeWidth="10" fill="none" fillOpacity="0.3"/>
    <circle cx="128" cy="108" r="18" fill="currentColor"/>
  </svg>
);

const ArbLogo = () => (
  <svg viewBox="0 0 256 256" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="128" cy="128" r="120" stroke="currentColor" strokeWidth="10" fill="none" fillOpacity="0.3"/>
    <path d="M80 160h96v-16H96v-24h64v-16H96V80h80V64H80v96z" fill="currentColor"/>
  </svg>
);

const logos = [
  { Component: EthLogo, name: "ETH" },
  { Component: BtcLogo, name: "BTC" },
  { Component: SolLogo, name: "SOL" },
  { Component: UsdtLogo, name: "USDT" },
  { Component: DogeLogo, name: "DOGE" },
  { Component: MaticLogo, name: "MATIC" },
  { Component: AvaxLogo, name: "AVAX" },
  { Component: LinkLogo, name: "LINK" },
  { Component: ArbLogo, name: "ARB" },
];

const items = Array.from({ length: 18 }, (_, i) => {
  const crypto = logos[i % logos.length];
  return {
    ...crypto,
    id: i,
    size: 24 + Math.random() * 50,
    left: Math.random() * 100,
    delay: Math.random() * 35,
    duration: 30 + Math.random() * 40,
    opacity: 0.03 + Math.random() * 0.05,
  };
});

const CryptoItem = memo(function CryptoItem({
  Component,
  size,
  left,
  delay,
  duration,
  opacity,
  id,
}: {
  Component: React.FC;
  size: number;
  left: number;
  delay: number;
  duration: number;
  opacity: number;
  id: number;
}) {
  return (
    <div
      className="crypto-item absolute"
      style={{
        left: `${left}%`,
        width: `${size}px`,
        height: `${size}px`,
        opacity,
        animationDelay: `${delay}s`,
        animationDuration: `${duration}s`,
      }}
    >
      <Component />
    </div>
  );
});

export default function CryptoBackground() {
  return (
    <div className="crypto-bg fixed inset-0 z-[-5] overflow-hidden pointer-events-none">
      {items.map((item) => (
        <CryptoItem key={item.id} {...item} />
      ))}
    </div>
  );
}