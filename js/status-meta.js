/**
 * Shared status metadata for room states.
 * In the Vue 3 app this belongs in e.g. `src/constants/roomStatus.js`
 * and would be imported wherever room status colors/labels are needed.
 */
window.STATUS_META = {
  disponible: {
    label: 'Disponible',
    short: 'Libre',
    badge: 'bg-emerald-400/10 text-emerald-300 ring-1 ring-inset ring-emerald-400/30',
    dot: 'bg-emerald-400 shadow-[0_0_8px_2px_rgba(52,211,153,0.7)]',
    ring: 'ring-emerald-400/20 hover:ring-emerald-400/50',
    glow: 'hover:shadow-[0_0_30px_-6px_rgba(52,211,153,0.45)]',
    accentText: 'text-emerald-300',
    accentBtn: 'bg-emerald-400 text-slate-950 hover:bg-emerald-300',
  },
  ocupada: {
    label: 'Ocupada',
    short: 'Ocupada',
    badge: 'bg-violet-400/10 text-violet-300 ring-1 ring-inset ring-violet-400/30',
    dot: 'bg-violet-400 shadow-[0_0_8px_2px_rgba(167,139,250,0.7)]',
    ring: 'ring-violet-400/20 hover:ring-violet-400/50',
    glow: 'hover:shadow-[0_0_30px_-6px_rgba(167,139,250,0.45)]',
    accentText: 'text-violet-300',
    accentBtn: 'bg-violet-500 text-white hover:bg-violet-400',
  },
  sucia: {
    label: 'Mantenimiento',
    short: 'Sucia',
    badge: 'bg-amber-400/10 text-amber-300 ring-1 ring-inset ring-amber-400/30',
    dot: 'bg-amber-400 shadow-[0_0_8px_2px_rgba(251,191,36,0.7)]',
    ring: 'ring-amber-400/20 hover:ring-amber-400/50',
    glow: 'hover:shadow-[0_0_30px_-6px_rgba(251,191,36,0.45)]',
    accentText: 'text-amber-300',
    accentBtn: 'bg-amber-400 text-slate-950 hover:bg-amber-300',
  },
};

/** Simple, dependency-free line icons (stroke, 24x24 viewBox). */
window.ICONS = {
  bed: '<path d="M3 18v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7"/><path d="M3 18v2"/><path d="M21 18v2"/><path d="M3 13h18"/><path d="M7 13V9a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v4"/>',
  userCheck: '<circle cx="9" cy="8" r="3.25"/><path d="M3.5 20a5.5 5.5 0 0 1 11 0"/><path d="m16.5 11 1.75 1.75L21.5 9.5"/>',
  spray: '<path d="M9 3v3"/><path d="M6 6h6l1 2H5z"/><path d="M7 8h4l1.2 11.2a1 1 0 0 1-1 1.1H6.8a1 1 0 0 1-1-1.1z"/><path d="M15 6h1.5"/><path d="M16 9.5h1.5"/><path d="M15 13h1.5"/>',
  logo: '<path d="M4 20V9.5L12 4l8 5.5V20"/><path d="M9 20v-6h6v6"/>',
  filter: '<path d="M4 5h16"/><path d="M7 12h10"/><path d="M10 19h4"/>',
  calendar: '<rect x="3" y="4.5" width="18" height="16" rx="2"/><path d="M8 3v3"/><path d="M16 3v3"/><path d="M3 9.5h18"/>',
  idCard: '<rect x="2.5" y="5" width="19" height="14" rx="2"/><circle cx="8.5" cy="12" r="2"/><path d="M6 16.5c.5-1.8 1.9-2.5 2.5-2.5s2 .7 2.5 2.5"/><path d="M14.5 10h4"/><path d="M14.5 13h4"/>',
  door: '<path d="M9 3.5v17"/><path d="M9 3.5h8v17H9"/><path d="M17 3.5H6.5A1.5 1.5 0 0 0 5 5v14a1.5 1.5 0 0 0 1.5 1.5H9"/><circle cx="12" cy="12.2" r=".9" fill="currentColor" stroke="none"/>',
  sparkleCheck: '<path d="M5 5.5 5.8 8 8 8.8 5.8 9.6 5 12l-.8-2.4L2 8.8l2.2-.8Z"/><path d="M18 3l.9 2.6L21.5 6.5l-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9Z"/><path d="m9 16 2.5 2.5L18 12"/>',
  wifi: '<path d="M2 8.5a15 15 0 0 1 20 0"/><path d="M5.5 12a10 10 0 0 1 13 0"/><path d="M9 15.5a5 5 0 0 1 6 0"/><circle cx="12" cy="19" r="1" fill="currentColor" stroke="none"/>',
  view: '<path d="M3 20 9 8l4 6 3-4 5 10Z"/><circle cx="8" cy="5" r="2"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
};
