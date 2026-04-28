# Sistema de Turno Justo para Consulta Médica

> Algoritmo de **Cola de Prioridad con Envejecimiento (Priority Aging)** aplicado a la gestión de turnos en consulta médica — Proyecto de Estructuras de Algoritmos · UNID 2026

---

## Tabla de contenidos

- [Descripción](#descripción)
- [Demo](#demo)
- [Características](#características)
- [Arquitectura del proyecto](#arquitectura-del-proyecto)
- [Algoritmo: Priority Aging](#algoritmo-priority-aging)
- [Cómo usar](#cómo-usar)
- [Tecnologías](#tecnologías)
- [Autor](#autor)

---

## Descripción

Aplicación web de gestión de turnos médicos que implementa un algoritmo de **cola de prioridad con envejecimiento** para garantizar atención justa a todos los pacientes — incluyendo los de consulta general — sin importar la cantidad de urgencias que lleguen.

El sistema clasifica a cada paciente por su condición médica y ajusta dinámicamente su prioridad con el paso del tiempo, eliminando el problema de **inanición (starvation)** presente en colas de prioridad pura.

---

## Demo

Abre `index.html` directamente en cualquier navegador moderno — no requiere servidor ni instalación.

```
Turno_Medico/
└── index.html   ← abrir aquí
```

---

## Características

| Funcionalidad | Descripción |
|---|---|
| **Registro de pacientes** | Nombre + categoría → posición automática en cola |
| **Prioridad base** | Urgencia › Especial › General |
| **Aging dinámico** | Simula +30 min y sube la prioridad de todos en espera |
| **Sin inanición** | Todo paciente eventual alcanza la máxima prioridad |
| **Log en tiempo real** | Registro de cada acción en formato de consola |
| **Reporte de cierre** | Resumen del día: atendidos, ciclos de aging |
| **Diseño responsivo** | Funciona en desktop y mobile |

---

## Arquitectura del proyecto

```
Turno_Medico/
├── index.html          # Estructura semántica — punto de entrada
├── css/
│   └── styles.css      # Estilos: estética "Lujo Médico Refinado"
└── js/
    └── app.js          # Lógica: clase MedicalPriorityQueue + UI
```

> Sin dependencias externas. Vanilla HTML5 · CSS3 · JavaScript ES6.

---

## Algoritmo: Priority Aging

### Problema base — Starvation

En una cola de prioridad pura, si llegan urgencias de forma continua, los pacientes de consulta general **nunca son atendidos**.

### Solución — Aging

Cada ciclo de tiempo (simulado con el botón `Simular +30 min`) incrementa en `+1` la prioridad de **todos** los pacientes en espera:

```
Prioridad base:
  Urgencia         → P4
  Adulto mayor     → P3
  Embarazo         → P3
  Discapacidad     → P3
  Consulta general → P1

Tras 3 ciclos de aging:
  Consulta general → P4  (ahora compite con Urgencia)
```

La cola se reordena después de cada ciclo respetando la estabilidad FIFO entre pacientes de igual prioridad (por `id` de llegada).

### Implementación

```js
class MedicalPriorityQueue {
    addPatient(name, condition)  // Inserta y reordena
    attendNext()                 // Pop del elemento [0]
    applyAging()                 // +1 prioridad a todos + reorden
    _sort()                      // Orden: prioridad DESC, id ASC
}
```

---

## Cómo usar

1. **Iniciar jornada** — Activa la interfaz principal.
2. **Registrar paciente** — Escribe el nombre, selecciona la categoría y presiona `Registrar en cola`.
3. **Atender** — `Atender siguiente` atiende siempre al paciente `[0]` (mayor prioridad actual).
4. **Aging** — `Simular +30 min` aplica un ciclo de envejecimiento y reordena la cola.
5. **Cerrar día** — Genera el reporte final y reinicia el sistema.

> Tip: presiona `Enter` en el campo de nombre para registrar rápidamente.

---

## Tecnologías

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript_ES6-F7DF1E?style=flat&logo=javascript&logoColor=black)

- **Sin frameworks** — Vanilla JS puro, sin dependencias
- **Tipografías**: Cormorant Garamond · Syne · JetBrains Mono (Google Fonts)
- **Paleta**: `#060B10` · `#D4AF37` · `#F4F1EA`

---

## Autor

**Miguel Lagunes**  
Estructuras de Algoritmos — UNID 2026

---

*Este proyecto es de carácter académico.*
