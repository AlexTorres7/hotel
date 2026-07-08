/**
 * App.vue (root)
 * --------------
 * In the real project:
 *  - `rooms` would live in a Pinia store (e.g. useRoomsStore) instead of root data().
 *  - `activeView` / navigation would be driven by vue-router's current route,
 *    with each view below mounted through <router-view> at its own path.
 *  - checkIn / checkOut / markClean would be store actions, likely calling an API.
 */
const RoomsSeed = [
  { id: 1, number: '101', floor: 1, type: 'Simple', status: 'disponible', view: 'Vista al jardín' },
  { id: 2, number: '102', floor: 1, type: 'Doble', status: 'ocupada', guest: { name: 'Elena Ríos', docId: '38.204.115', checkIn: '2026-07-04', checkOut: '2026-07-09', days: 3, consumption: 214 } },
  { id: 3, number: '103', floor: 1, type: 'Suite', status: 'sucia', note: 'Huésped hizo check-out, pendiente limpieza profunda', reportedHoursAgo: 1 },
  { id: 4, number: '104', floor: 1, type: 'Simple', status: 'disponible', view: 'Vista interior' },
  { id: 5, number: '201', floor: 2, type: 'Doble', status: 'ocupada', guest: { name: 'Tomás Bianchi', docId: 'AAB214499', checkIn: '2026-07-02', checkOut: '2026-07-10', days: 5, consumption: 486 } },
  { id: 6, number: '202', floor: 2, type: 'Suite', status: 'disponible', view: 'Vista panorámica a la ciudad' },
  { id: 7, number: '203', floor: 2, type: 'Simple', status: 'ocupada', guest: { name: 'Noa Fernández', docId: '40.911.882', checkIn: '2026-07-06', checkOut: '2026-07-08', days: 1, consumption: 62 } },
  { id: 8, number: '204', floor: 2, type: 'Doble', status: 'sucia', note: 'Reporte de minibar y toallas', reportedHoursAgo: 3 },
  { id: 9, number: '301', floor: 3, type: 'Suite', status: 'ocupada', guest: { name: 'Marco Silvestri', docId: 'PA0459213', checkIn: '2026-06-30', checkOut: '2026-07-12', days: 7, consumption: 1120 } },
  { id: 10, number: '302', floor: 3, type: 'Doble', status: 'disponible', view: 'Vista al jardín' },
  { id: 11, number: '303', floor: 3, type: 'Simple', status: 'disponible', view: 'Vista interior' },
  { id: 12, number: '304', floor: 3, type: 'Suite', status: 'sucia', note: 'Mantenimiento de aire acondicionado', reportedHoursAgo: 6 },
];

window.AppComponent = {
  components: {
    Sidebar: window.SidebarComponent,
    RoomsView: window.RoomsViewComponent,
    CheckinView: window.CheckinViewComponent,
    CleaningView: window.CleaningViewComponent,
  },
  data() {
    return {
      activeView: 'habitaciones', // would be derived from route.path via vue-router
      rooms: RoomsSeed,
      prefillRoomId: null,
    };
  },
  methods: {
    navigate(view) {
      this.activeView = view;
      if (view !== 'check-in') this.prefillRoomId = null;
    },
    // @click handler bubbled from RoomCard's front-face button
    quickAction(room) {
      if (room.status === 'disponible') {
        this.prefillRoomId = room.id;
        this.activeView = 'check-in';
      } else if (room.status === 'sucia') {
        this.markClean(room);
      }
    },
    checkOut(room) {
      const target = this.rooms.find(r => r.id === room.id);
      if (!target) return;
      target.status = 'sucia';
      target.note = 'Check-out reciente, pendiente limpieza';
      target.reportedHoursAgo = 0;
      delete target.guest;
    },
    markClean(room) {
      const target = this.rooms.find(r => r.id === room.id);
      if (!target) return;
      target.status = 'disponible';
      target.view = target.view || 'Vista interior';
      delete target.note;
      delete target.reportedHoursAgo;
    },
    // handles CheckinView's submit event — assigns the guest and flips room to 'ocupada'
    handleCheckIn(payload) {
      const target = this.rooms.find(r => r.id === payload.roomId);
      if (!target) return;
      const days = Math.max(1, Math.round((new Date(payload.checkOut) - new Date(payload.checkIn)) / 86400000));
      target.status = 'ocupada';
      target.guest = {
        name: payload.name,
        docId: payload.docId,
        checkIn: payload.checkIn,
        checkOut: payload.checkOut,
        days,
        consumption: 0,
      };
      this.prefillRoomId = null;
    },
  },
  template: `
    <div class="flex h-screen w-screen overflow-hidden bg-slate-950 text-slate-100">
      <Sidebar :active-view="activeView" @navigate="navigate" />
      <main class="relative flex-1 overflow-y-auto">
        <div class="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_15%_0%,rgba(34,211,238,0.08),transparent_45%),radial-gradient(circle_at_85%_100%,rgba(167,139,250,0.08),transparent_45%)]"></div>

        <RoomsView
          v-if="activeView === 'habitaciones'"
          :rooms="rooms"
          @quick-action="quickAction"
          @checkout="checkOut"
        />
        <CheckinView
          v-else-if="activeView === 'check-in'"
          :rooms="rooms"
          :prefill-room-id="prefillRoomId"
          @submit="handleCheckIn"
        />
        <CleaningView
          v-else-if="activeView === 'limpieza'"
          :rooms="rooms"
          @clean="markClean"
        />
      </main>
    </div>
  `,
};
