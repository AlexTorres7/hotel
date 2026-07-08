/**
 * RoomCard.vue
 * ------------
 * Props: room (Object) — { id, number, floor, type, status, guest? }
 * Emits: quick-action(room) — front-face button (assign guest / mark clean)
 *        checkout(room)     — back-face button on occupied rooms
 *
 * Local `flipped` state simulates the "flip card" interaction. In production this
 * could stay local UI state (no need to lift to a store) — it's purely presentational.
 */
window.RoomCardComponent = {
  props: { room: { type: Object, required: true } },
  emits: ['quick-action', 'checkout'],
  data() {
    return { flipped: false }; // @click toggles this — no store needed, purely visual
  },
  computed: {
    meta() {
      return window.STATUS_META[this.room.status];
    },
    icons() { return window.ICONS; },
  },
  methods: {
    toggle() { this.flipped = !this.flipped; },
    onQuickAction(e) {
      e.stopPropagation(); // don't trigger the flip
      this.$emit('quick-action', this.room);
    },
    onCheckout(e) {
      e.stopPropagation();
      this.$emit('checkout', this.room);
      this.flipped = false;
    },
  },
  template: `
    <div class="h-72 [perspective:1400px]">
      <div
        class="relative h-full w-full cursor-pointer transition-transform duration-700 ease-[cubic-bezier(0.4,0.2,0.2,1)] [transform-style:preserve-3d]"
        :class="flipped ? '[transform:rotateY(180deg)]' : ''"
        @click="toggle"
      >
        <!-- FRONT FACE -->
        <div
          class="absolute inset-0 flex flex-col rounded-2xl border border-white/[0.06] bg-slate-900/60 p-5 ring-1 shadow-lg shadow-black/20 backdrop-blur transition-shadow duration-300 [backface-visibility:hidden]"
          :class="[meta.ring, meta.glow]"
        >
          <div class="flex items-start justify-between">
            <div>
              <p class="font-mono text-4xl font-bold leading-none tracking-tight text-white">{{ room.number }}</p>
              <p class="mt-1.5 text-xs font-medium uppercase tracking-wider text-slate-500">{{ room.type }} · Piso {{ room.floor }}</p>
            </div>
            <span class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold" :class="meta.badge">
              <span class="h-1.5 w-1.5 rounded-full" :class="meta.dot"></span>
              {{ meta.label }}
            </span>
          </div>

          <!-- v-if="room.status === 'ocupada'" — show a compact guest summary on the front -->
          <div v-if="room.status === 'ocupada'" class="mt-4 flex items-center gap-2.5 rounded-xl bg-white/[0.03] px-3 py-2.5">
            <div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-400/10 text-xs font-semibold text-violet-300 ring-1 ring-violet-400/20">
              {{ room.guest.name.split(' ').map(w => w[0]).slice(0,2).join('') }}
            </div>
            <div class="min-w-0 leading-tight">
              <p class="truncate text-sm font-medium text-slate-200">{{ room.guest.name }}</p>
              <p class="text-xs text-slate-500">Día {{ room.guest.days }} de estancia</p>
            </div>
          </div>

          <div class="mt-auto pt-4">
            <!-- v-if="room.status !== 'ocupada'" quick action; occupied rooms only flip for checkout -->
            <button
              v-if="room.status === 'disponible'"
              type="button"
              @click="onQuickAction"
              class="w-full rounded-lg px-3 py-2 text-sm font-semibold transition-colors"
              :class="meta.accentBtn"
            >
              Registrar Huésped
            </button>
            <button
              v-else-if="room.status === 'sucia'"
              type="button"
              @click="onQuickAction"
              class="w-full rounded-lg px-3 py-2 text-sm font-semibold transition-colors"
              :class="meta.accentBtn"
            >
              Marcar como Limpia
            </button>
            <p v-else class="flex items-center justify-center gap-1.5 text-xs font-medium text-slate-500">
              Toca la tarjeta para ver detalles
              <svg viewBox="0 0 24 24" class="h-3.5 w-3.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>
            </p>
          </div>
        </div>

        <!-- BACK FACE -->
        <div
          class="absolute inset-0 flex flex-col rounded-2xl border border-white/[0.06] bg-slate-900/80 p-5 ring-1 shadow-lg shadow-black/20 backdrop-blur [backface-visibility:hidden] [transform:rotateY(180deg)]"
          :class="meta.ring"
        >
          <!-- v-if="room.status === 'ocupada'" : guest detail block -->
          <template v-if="room.status === 'ocupada'">
            <p class="text-[11px] font-medium uppercase tracking-wider text-slate-500">Huésped actual</p>
            <p class="mt-1 font-display text-lg font-semibold text-white">{{ room.guest.name }}</p>
            <p class="mt-0.5 text-xs text-slate-500">DNI/Pasaporte {{ room.guest.docId }}</p>

            <div class="mt-4 grid grid-cols-2 gap-3">
              <div class="rounded-xl bg-white/[0.03] p-3">
                <p class="text-[11px] uppercase tracking-wider text-slate-500">Días de estancia</p>
                <p class="mt-1 font-mono text-xl font-semibold text-white">{{ room.guest.days }}</p>
              </div>
              <div class="rounded-xl bg-white/[0.03] p-3">
                <p class="text-[11px] uppercase tracking-wider text-slate-500">Consumo</p>
                <p class="mt-1 font-mono text-xl font-semibold text-white">\${{ room.guest.consumption.toLocaleString('es') }}</p>
              </div>
            </div>
            <p class="mt-3 text-xs text-slate-500">Entrada {{ room.guest.checkIn }} · Salida prevista {{ room.guest.checkOut }}</p>

            <button
              type="button"
              @click="onCheckout"
              class="mt-auto w-full rounded-lg px-3 py-2 text-sm font-semibold transition-colors"
              :class="meta.accentBtn"
            >
              Check-out
            </button>
          </template>

          <!-- v-else-if="room.status === 'disponible'" : amenities placeholder -->
          <template v-else-if="room.status === 'disponible'">
            <p class="text-[11px] font-medium uppercase tracking-wider text-slate-500">Detalles de la habitación</p>
            <p class="mt-1 font-display text-lg font-semibold text-white">{{ room.type }} · Piso {{ room.floor }}</p>
            <ul class="mt-4 space-y-2 text-sm text-slate-300">
              <li class="flex items-center gap-2"><svg viewBox="0 0 24 24" class="h-4 w-4 text-emerald-300" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" v-html="icons.view"></svg> {{ room.view }}</li>
              <li class="flex items-center gap-2"><svg viewBox="0 0 24 24" class="h-4 w-4 text-emerald-300" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" v-html="icons.wifi"></svg> Wifi simétrico 1 Gbps</li>
            </ul>
            <button type="button" @click="onQuickAction" class="mt-auto w-full rounded-lg px-3 py-2 text-sm font-semibold transition-colors" :class="meta.accentBtn">
              Registrar Huésped
            </button>
          </template>

          <!-- v-else : maintenance note -->
          <template v-else>
            <p class="text-[11px] font-medium uppercase tracking-wider text-slate-500">Aviso de mantenimiento</p>
            <p class="mt-1 font-display text-lg font-semibold text-white">{{ room.type }} · Piso {{ room.floor }}</p>
            <p class="mt-4 text-sm text-slate-300">{{ room.note }}</p>
            <p class="mt-1 text-xs text-slate-500">Reportado hace {{ room.reportedHoursAgo }} h</p>
            <button type="button" @click="onQuickAction" class="mt-auto w-full rounded-lg px-3 py-2 text-sm font-semibold transition-colors" :class="meta.accentBtn">
              Marcar como Limpia
            </button>
          </template>
        </div>
      </div>
    </div>
  `,
};
