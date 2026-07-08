/**
 * RoomsView.vue — mounted at /habitaciones
 * Props: rooms (Array)
 * Emits: quick-action(room), checkout(room) — bubbled straight up to the store/App
 */
window.RoomsViewComponent = {
  props: { rooms: { type: Array, required: true } },
  emits: ['quick-action', 'checkout'],
  data() {
    return {
      filter: 'todas', // local UI-only state — could be a ref() in <script setup>
      filters: [
        { key: 'todas', label: 'Todas' },
        { key: 'disponible', label: 'Disponibles' },
        { key: 'ocupada', label: 'Ocupadas' },
        { key: 'sucia', label: 'Mantenimiento' },
      ],
    };
  },
  computed: {
    // computed() — recompute filtered list whenever `rooms` or `filter` changes
    filteredRooms() {
      if (this.filter === 'todas') return this.rooms;
      return this.rooms.filter(r => r.status === this.filter);
    },
    counts() {
      return {
        disponible: this.rooms.filter(r => r.status === 'disponible').length,
        ocupada: this.rooms.filter(r => r.status === 'ocupada').length,
        sucia: this.rooms.filter(r => r.status === 'sucia').length,
      };
    },
  },
  template: `
    <div class="p-8">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 class="font-display text-2xl font-semibold tracking-tight text-white">Habitaciones</h1>
          <p class="mt-1 text-sm text-slate-400">
            {{ counts.disponible }} disponibles · {{ counts.ocupada }} ocupadas · {{ counts.sucia }} en mantenimiento
          </p>
        </div>

        <!-- v-for="f in filters" — local filter chips, no route change -->
        <div class="flex items-center gap-1.5 rounded-xl border border-white/5 bg-white/[0.02] p-1">
          <button
            v-for="f in filters"
            :key="f.key"
            type="button"
            @click="filter = f.key"
            class="rounded-lg px-3 py-1.5 text-sm font-medium transition-colors"
            :class="filter === f.key ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-slate-200'"
          >
            {{ f.label }}
          </button>
        </div>
      </div>

      <!-- v-for="room in filteredRooms" :key="room.id" -->
      <div class="mt-7 grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-5">
        <RoomCard
          v-for="room in filteredRooms"
          :key="room.id"
          :room="room"
          @quick-action="$emit('quick-action', $event)"
          @checkout="$emit('checkout', $event)"
        />
      </div>

      <p v-if="filteredRooms.length === 0" class="mt-16 text-center text-sm text-slate-500">
        No hay habitaciones en este estado.
      </p>
    </div>
  `,
};
