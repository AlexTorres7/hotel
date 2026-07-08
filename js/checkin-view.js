/**
 * CheckinView.vue — mounted at /check-in
 * Props: rooms (Array), prefillRoomId (Number|null) — set when arriving via a room's
 *        "Registrar Huésped" quick action, so the dropdown pre-selects that room.
 * Emits: submit(payload) — { name, docId, checkIn, checkOut, roomId } — App performs the mutation.
 */
window.CheckinViewComponent = {
  props: {
    rooms: { type: Array, required: true },
    prefillRoomId: { type: [Number, null], default: null },
  },
  emits: ['submit'],
  data() {
    return {
      // reactive() form model — in <script setup> this would be a single reactive({...})
      form: {
        name: '',
        docId: '',
        checkIn: this.todayISO(),
        checkOut: '',
        roomId: this.prefillRoomId,
      },
      submitted: false,
    };
  },
  watch: {
    // watch(() => props.prefillRoomId, ...) — keep dropdown in sync if user navigates in again
    prefillRoomId(val) {
      if (val) this.form.roomId = val;
    },
  },
  computed: {
    // computed() — only rooms currently free show up in the assignment dropdown
    availableRooms() {
      return this.rooms.filter(r => r.status === 'disponible');
    },
    isValid() {
      return (
        this.form.name.trim().length > 1 &&
        this.form.docId.trim().length > 3 &&
        !!this.form.checkIn &&
        !!this.form.checkOut &&
        this.form.checkOut >= this.form.checkIn &&
        !!this.form.roomId
      );
    },
    icons() { return window.ICONS; },
  },
  methods: {
    todayISO() {
      return new Date().toISOString().slice(0, 10);
    },
    // @submit.prevent="handleSubmit" on the <form>
    handleSubmit() {
      if (!this.isValid) return;
      this.$emit('submit', { ...this.form });
      this.submitted = true;
      setTimeout(() => { this.submitted = false; }, 2400);
      this.form = { name: '', docId: '', checkIn: this.todayISO(), checkOut: '', roomId: null };
    },
  },
  template: `
    <div class="mx-auto max-w-3xl p-8">
      <h1 class="font-display text-2xl font-semibold tracking-tight text-white">Check-in Rápido</h1>
      <p class="mt-1 text-sm text-slate-400">Registra a un huésped y asígnalo a una habitación disponible.</p>

      <div class="relative mt-7 rounded-2xl border border-white/[0.06] bg-slate-900/60 p-7 shadow-lg shadow-black/20 backdrop-blur">
        <!-- @submit.prevent="handleSubmit" -->
        <form @submit.prevent="handleSubmit" class="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">

          <!-- Nombre del huésped — v-model="form.name" -->
          <label class="block">
            <span class="text-xs font-medium uppercase tracking-wider text-slate-500">Nombre del huésped</span>
            <input
              v-model="form.name"
              type="text"
              placeholder="Ej. Elena Ríos"
              class="mt-2 w-full rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-sm text-white placeholder-slate-600 outline-none transition-colors focus:border-cyan-400/50 focus:ring-1 focus:ring-cyan-400/50"
            />
          </label>

          <!-- DNI / Pasaporte — v-model="form.docId" -->
          <label class="block">
            <span class="text-xs font-medium uppercase tracking-wider text-slate-500">DNI / Pasaporte</span>
            <div class="relative mt-2">
              <svg viewBox="0 0 24 24" class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-600" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" v-html="icons.idCard"></svg>
              <input
                v-model="form.docId"
                type="text"
                placeholder="00.000.000"
                class="w-full rounded-lg border border-white/10 bg-white/[0.03] py-2.5 pl-10 pr-3.5 text-sm text-white placeholder-slate-600 outline-none transition-colors focus:border-cyan-400/50 focus:ring-1 focus:ring-cyan-400/50"
              />
            </div>
          </label>

          <!-- Fecha de entrada — simulated datepicker (native input styled) — v-model="form.checkIn" -->
          <label class="block">
            <span class="text-xs font-medium uppercase tracking-wider text-slate-500">Fecha de entrada</span>
            <div class="relative mt-2">
              <svg viewBox="0 0 24 24" class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-600" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" v-html="icons.calendar"></svg>
              <input
                v-model="form.checkIn"
                type="date"
                class="w-full rounded-lg border border-white/10 bg-white/[0.03] py-2.5 pl-10 pr-3.5 text-sm text-white outline-none [color-scheme:dark] transition-colors focus:border-cyan-400/50 focus:ring-1 focus:ring-cyan-400/50"
              />
            </div>
          </label>

          <!-- Fecha de salida — v-model="form.checkOut" -->
          <label class="block">
            <span class="text-xs font-medium uppercase tracking-wider text-slate-500">Fecha de salida</span>
            <div class="relative mt-2">
              <svg viewBox="0 0 24 24" class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-600" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" v-html="icons.calendar"></svg>
              <input
                v-model="form.checkOut"
                type="date"
                class="w-full rounded-lg border border-white/10 bg-white/[0.03] py-2.5 pl-10 pr-3.5 text-sm text-white outline-none [color-scheme:dark] transition-colors focus:border-cyan-400/50 focus:ring-1 focus:ring-cyan-400/50"
              />
            </div>
          </label>

          <!-- Selector de habitación — v-model="form.roomId", options from computed availableRooms -->
          <label class="block sm:col-span-2">
            <span class="text-xs font-medium uppercase tracking-wider text-slate-500">Asignar habitación</span>
            <div class="relative mt-2">
              <svg viewBox="0 0 24 24" class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-600" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" v-html="icons.door"></svg>
              <select
                v-model="form.roomId"
                class="w-full appearance-none rounded-lg border border-white/10 bg-white/[0.03] py-2.5 pl-10 pr-9 text-sm text-white outline-none transition-colors focus:border-cyan-400/50 focus:ring-1 focus:ring-cyan-400/50"
              >
                <option :value="null" disabled class="bg-slate-900">Selecciona una habitación disponible</option>
                <option v-for="r in availableRooms" :key="r.id" :value="r.id" class="bg-slate-900">
                  Hab. {{ r.number }} · {{ r.type }} · Piso {{ r.floor }}
                </option>
              </select>
              <svg viewBox="0 0 24 24" class="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>
            </div>
            <p class="mt-2 text-xs text-slate-500">{{ availableRooms.length }} habitaciones disponibles ahora mismo</p>
          </label>

          <div class="sm:col-span-2 mt-2 flex items-center gap-3">
            <button
              type="submit"
              :disabled="!isValid"
              class="rounded-lg bg-gradient-to-r from-cyan-400 to-violet-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_0_24px_-6px_rgba(34,211,238,0.6)] transition-opacity disabled:cursor-not-allowed disabled:opacity-30"
            >
              Confirmar Check-in
            </button>
            <p v-if="submitted" class="text-sm font-medium text-emerald-300">Huésped registrado correctamente.</p>
          </div>
        </form>
      </div>
    </div>
  `,
};
