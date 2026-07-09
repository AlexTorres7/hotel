import { defineStore } from "pinia";
import { ref, computed } from "vue";

export interface Room {
    id: number
    number: string
    floor: number
    type: string
    status: 'disponible' | 'ocupada' | 'sucia'
    view? : string
    guest? : Guest
    note? : string
    reportedHoursAgo?: number
}

export interface Guest {
    name: string
    docId: string
    checkIn: string
    checkOut: string
    days: number
    consumption: number
}

//Datos Dummy para iniciar
const INITIAL_ROOMS = [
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

const calculateStayDays = (checkInDate: string, checkOutDate: string): number => {
    const checkIn = new Date (checkInDate)
    const checkOut = new Date (checkOutDate)

    const utcCheckIn = new Date(checkIn.getUTCFullYear(), checkIn.getUTCFullMonth(), checkIn.getUTCFullDate())
    const utcCheckOut = new Date(checkOut.getUTCFullYear(), checkOut.getUTCFullMonth(), checkOut.getUTCFullDate())

    const days = Math.floor((utcCheckOut - utcCheckIn)/ (1000 * 60 * 60 * 24))

    if (days < 0 ) throw new Error("Checkout debe ser despues de checkin");
    if (days === 0) return 1

    return days
}


export const useRoomsStore = defineStore( 'rooms', () => {
    //State
    const rooms = ref(INITIAL_ROOMS)

    //Getters
    const availableCount = computed(() =>
    rooms.value.filter(r => r.status === 'disponible').length
    )

    const occupiedCount = computed(() => 
    rooms.value.filter(r => r.status === 'ocupada').length
    )

    const dirtyCount = computed(() => 
    rooms.value.filter(r => r.status === 'sucia').length
    )

    //Actions
    const checkIn = (roomId: number, guestData: Omit<Guest, 'days' | 'consumption') => {
        const target = rooms.value.find( r => r.id === roomId)
        if(!target) return

        if(target.status != 'disponible') {
            throw new Error(`Habitacion ${roomId} no esta disponible`)
        }

        const days = calculateStayDays(guestData.checkIn, guestData.checkOut)
        target.status = 'ocupada'
        target.guest = {
            name: guestData.name,
            docId: guestData.docId,
            checkIn: guestData.checkIn,
            checkOut: guestData.checkOut,
            days,
            consumption: 0,
        };

    }

    const checkOut = (roomId: number) => {
        const target = rooms.value.find( r => r.id === roomId)
        if(!target ) return

        target.status = 'sucia'
        target.note = 'Checkout reciente, pendiente limpieza'
        target.reportedHoursAgo = 0
        delete target.guest
    }

    const markClean = (roomId: number) => {
        const target = rooms.value.find( r => r.id === roomId)
        if(!target) return

        target.status = 'disponible'
        target.view = target.view || 'Vista interior'
        delete target.note
        delete target.reportedHoursAgo
    }

    const updateConsumption = (roomId: number, amout: number) => {
        const target = rooms.value.find ( r => r.id === roomId)
        if(target?.guest){
            target.guest.consumption += amout
        }
    }
    
    return {rooms, availableCount, occupiedCount, dirtyCount, checkIn, checkOut, markClean}
})
