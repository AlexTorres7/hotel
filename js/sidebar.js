/**
 * Sidebar.vue
 * -----------
 * Props:  activeView (String) — current route key, drives active-state styling.
 * Emits:  navigate (viewKey) — parent swaps the router-view / route.
 *
 * In the real Vue Router app, replace the <button v-for> below with:
 *   <router-link v-for="item in navItems" :key="item.key" :to="item.path" custom v-slot="{ navigate, isActive }">
 * and drop the manual `activeView` prop/emit entirely.
 */
window.SidebarComponent = {
  props: { activeView: { type: String, required: true } },
  emits: ['navigate'],
  data() {
    return {
      // v-for target — in production this could come from a route config / Pinia UI store
      navItems: [
        { key: 'habitaciones', path: '/habitaciones', label: 'Habitaciones', icon: window.ICONS.bed },
        { key: 'check-in', path: '/check-in', label: 'Check-in', icon: window.ICONS.userCheck },
        { key: 'limpieza', path: '/limpieza', label: 'Limpieza', icon: window.ICONS.spray },
      ],
    };
  },
  template: `
    <aside class="flex h-full w-64 shrink-0 flex-col border-r border-white/5 bg-slate-950/80 px-4 py-6">
      <!-- Logo -->
      <div class="flex items-center gap-3 px-2">
        <div class="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-violet-500 shadow-[0_0_18px_-2px_rgba(34,211,238,0.6)]">
          <svg viewBox="0 0 24 24" class="h-5 w-5 text-slate-950" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" v-html="ICONS_logo"></svg>
        </div>
        <div class="leading-tight">
          <p class="font-display text-base font-semibold tracking-tight text-white">OmniStay</p>
          <p class="text-[11px] font-medium uppercase tracking-wider text-slate-500">Front Desk</p>
        </div>
      </div>

      <!-- Nav: @click emits navigate, parent owns the active route (v-for + :class binding on isActive) -->
      <nav class="mt-9 flex flex-col gap-1">
        <button
          v-for="item in navItems"
          :key="item.key"
          type="button"
          @click="$emit('navigate', item.key)"
          class="group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors"
          :class="activeView === item.key
            ? 'bg-white/[0.06] text-white'
            : 'text-slate-400 hover:bg-white/[0.03] hover:text-slate-200'"
        >
          <span
            class="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-full bg-gradient-to-b from-cyan-400 to-violet-500 transition-opacity"
            :class="activeView === item.key ? 'opacity-100' : 'opacity-0'"
          ></span>
          <svg viewBox="0 0 24 24" class="h-[18px] w-[18px] shrink-0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" v-html="item.icon"></svg>
          <span>{{ item.label }}</span>
        </button>
      </nav>

      <div class="mt-auto space-y-3">
        <div class="rounded-xl border border-white/5 bg-white/[0.02] p-3">
          <p class="text-[11px] uppercase tracking-wider text-slate-500">Turno actual</p>
          <p class="mt-1 text-sm font-medium text-slate-200">Recepción · 07:00–15:00</p>
        </div>
        <div class="flex items-center gap-2.5 rounded-xl px-2 py-1.5">
          <div class="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-slate-700 to-slate-800 text-xs font-semibold text-slate-200 ring-1 ring-white/10">MV</div>
          <div class="leading-tight">
            <p class="text-sm font-medium text-slate-200">Marina Vidal</p>
            <p class="text-xs text-slate-500">Recepcionista</p>
          </div>
        </div>
      </div>
    </aside>
  `,
  computed: {
    ICONS_logo() { return window.ICONS.logo; },
  },
};
