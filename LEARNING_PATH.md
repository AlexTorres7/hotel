# 🎓 OmniStay Dashboard — Learning Path

**Objetivo:** Aprender Vue 3 + Pinia + Nuxt construyendo un dashboard real de hotel

---

## 📋 TEMARIO

### **FASE 1: Foundation — Pinia Store** ✅ COMPLETADA
- [x] Introducción a Pinia (bodega central)
- [x] Crear un Store con State, Getters, Actions
- [x] Funciones auxiliares: `calculateStayDays()`
- [x] Lógica de checkIn, checkOut, markClean
- [x] Conceptos: `ref()`, `computed()`, arrow functions `=>`
- [x] **TypeScript: Tipos básicos**
- [x] **TypeScript: Propiedades opcionales `?`**
- [x] **Métodos de arrays: `find()`, `filter()`, `map()`, `some()`, `every()`**
- [x] **Getters vs Actions**
- [x] **Refactoring: eliminar redundancia**

### **FASE 2: Componentes Vue** ⏳ EMPEZANDO
- [ ] ¿Qué es un componente? (Explicación)
- [ ] Crear componente RoomsView (grid)
- [ ] Crear componente RoomCard (tarjeta flip)
- [ ] Props y Events (comunicación componentes)
- [ ] Integrar Store con componentes

### **FASE 3: Routing** (Próximas)
- [ ] Vue Router: 3 rutas principales
- [ ] Navegar entre /habitaciones, /check-in, /limpieza
- [ ] Pasar datos entre rutas

### **FASE 4: Polish** (Próximas)
- [ ] Formulario de check-in
- [ ] Validaciones
- [ ] Tailwind CSS
- [ ] Efectos interactivos

---

## 📚 CONCEPTOS APRENDIDOS

### ✅ **JavaScript Moderno**

| Concepto | Entendido | Ejemplo |
|----------|-----------|---------|
| Arrow functions `=>` | ✅ | `(x) => x * 2` |
| `.find()` | ✅ | `array.find(r => r.id === 101)` |
| `.filter()` | ✅ | `array.filter(r => r.status === 'disponible')` |
| Destructuring | ⏳ | `const { name, docId } = guest` |
| Spread operator | ⏳ | `{ ...guest, days: 5 }` |

### ✅ **Vue 3 / Pinia**

| Concepto | Entendido | Estado |
|----------|-----------|--------|
| Reactivity con `ref()` | ✅ | En Pinia Store |
| Computed con `computed()` | ✅ | En getters |
| Pinia Store structure | ✅ | rooms, checkIn, checkOut, markClean |
| State, Getters, Actions | ✅ | Todos implementados |

### ⏳ **TypeScript** (EMPEZANDO)

| Concepto | Entendido | Ejemplos |
|----------|-----------|----------|
| ¿Qué es TypeScript? | 🆕 | JavaScript + tipos |
| Tipos básicos | 🆕 | `string`, `number`, `boolean` |
| Propiedades opcionales `?` | 🆕 | `view?: string` |
| Interfaces | 🆕 | Próxima lección |
| `Omit<Type, Keys>` | 🆕 | Próxima lección |

---

## 🧪 EVALUACIONES

### **Evaluación 1: Pinia Store Básico** ✅ COMPLETADA

**Preguntas:**
1. ¿Qué es un Pinia Store? → Respuesta correcta: "La bodega central del hotel"
2. ¿Para qué sirve `computed()`? → Respuesta correcta: "Cálculos automáticos que se actualizan"
3. ¿Qué hace `calculateStayDays()`? → Respuesta correcta: "Calcula días entre dos fechas"

**Resultado:** ✅ APROBADO

---

### **Evaluación 2: TypeScript Básico** (PRÓXIMA)

Se ejecutará después de completar:
- Tipos básicos
- Interfaces
- Propiedades opcionales

---

### **Evaluación 3: Componentes Vue** (Después de Fase 2)

Se ejecutará después de crear:
- RoomsView
- RoomCard
- Props y Events

---

## 📊 PROGRESO GENERAL

```
████████░░░░░░░░░░░░░░░░░░░░░░░░ 25%

Fase 1: ████████ (100%) ✅
Fase 2: ░░░░░░░░░░░░░░░░░░░░ (0%)
Fase 3: ░░░░░░░░░░░░░░░░░░░░ (0%)
Fase 4: ░░░░░░░░░░░░░░░░░░░░ (0%)
```

---

## 💡 NOTAS IMPORTANTES

- **Siempre pregunta si no entiendes** — no hay preguntas tontas
- **Lee los ejemplos línea por línea**
- **Ejecuta el código mentalmente antes de escribirlo**
- **Revisa esta página antes de cada sesión**

---

## 🎯 PRÓXIMOS PASOS

1. ✅ Entender `?` en TypeScript
2. ➡️ Aprender tipos básicos (string, number, boolean)
3. ➡️ Crear interfaces para Room y Guest
4. ➡️ Actualizar Store con tipos correctos
