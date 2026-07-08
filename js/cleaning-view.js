/**
 * CleaningView.vue — mounted at /limpieza
 * Props: rooms (Array)
 * Emits: clean(room) — marks the room as available again.
 */
window.CleaningViewComponent = {
  props: { rooms: { type: Array, required: true } },
  emits: ['clean'],
  computed: {
    // computed() — only rooms flagged sucia/mantenimiento show up here
    dirtyRooms() {
      return this.rooms.filter(r => r.status === 'sucia');
    },
    icons() { return window.ICONS; },
  },
  template: `
    <div class="p-8">
      <h1 class="font-display text-2xl font-semibold tracking-tight text-white">Limpieza &amp; Mantenimiento</h1>
      <p class="mt-1 text-sm text-slate-400">{{ dirtyRooms.length }} habitaciones pendientes de servicio.</p>

      <!-- v-for="room in dirtyRooms" :key="room.id" -->
      <div class="mt-7 space-y-3">
        <div
          v-for="room in dirtyRooms"
          :key="room.id"
          class="flex items-center gap-4 rounded-2xl border border-amber-400/10 bg-slate-900/60 p-4 shadow-lg shadow-black/10 backdrop-blur"
        >
          <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-400/10 font-mono text-lg font-bold text-amber-300 ring-1 ring-amber-400/20">
            {{ room.number }}
          </div>
          <div class="min-w-0 flex-1">
            <p class="text-sm font-medium text-slate-200">{{ room.type }} · Piso {{ room.floor }}</p>
            <p class="mt-0.5 truncate text-xs text-slate-500">{{ room.note }} · reportado hace {{ room.reportedHoursAgo }} h</p>
          </div>
          <!-- @click="$emit('clean', room)" -->
          <button
            type="button"
            @click="$emit('clean', room)"
            class="flex shrink-0 items-center gap-1.5 rounded-lg bg-amber-400 px-3.5 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-300"
          >
            <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" v-html="icons.sparkleCheck"></svg>
            Marcar como Limpia
          </button>
        </div>
      </div>

      <div v-if="dirtyRooms.length === 0" class="mt-20 flex flex-col items-center gap-3 text-center">
        <div class="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-400/10 ring-1 ring-emerald-400/20">
          <svg viewBox="0 0 24 24" class="h-6 w-6 text-emerald-300" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" v-html="icons.sparkleCheck"></svg>
        </div>
        <p class="text-sm font-medium text-slate-300">Todas las habitaciones están limpias</p>
      </div>
    </div>
  `,
};
