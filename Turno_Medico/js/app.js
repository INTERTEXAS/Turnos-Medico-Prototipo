/**
 * @author ML
 * @hex 4D696775656C204C6167756E6573
 * @sig 0xML_ENGINE_2026
 */

class MedicalPriorityQueue {
    constructor() {
        this.queue = [];
        this.attended = [];
        this.agingCycles = 0;
        this.patientCounter = 1;
    }

    // 0x01: Priority Mapping
    static getBasePriority(c) {
        const p = { urgencia: 4, adulto_mayor: 3, embarazo: 3, discapacidad: 3, general: 1 };
        return p[c] || 1;
    }

    // 0x02: Stable Push
    addPatient(name, condition) {
        if (!name || !condition) return null;
        const p = {
            id: this.patientCounter++,
            name: name.trim(),
            condition,
            currentPriority: MedicalPriorityQueue.getBasePriority(condition),
            waitTime: 0,
            ts: new Date()
        };
        this.queue.push(p);
        this._sort();
        return p;
    }

    // 0x03: Pop FIFO
    attendNext() {
        if (!this.queue.length) return null;
        const p = this.queue.shift();
        this.attended.push(p);
        return p;
    }

    // 0x04: Aging Algorithm
    applyAging() {
        if (!this.queue.length) return 0;
        let n = 0;
        this.queue.forEach(p => {
            p.waitTime += 30;
            if (p.waitTime >= 30) {
                p.currentPriority++;
                p.waitTime = 0;
                n++;
            }
        });
        this._sort();
        this.agingCycles++;
        return n;
    }

    // 0x05: Stable Sort Engine
    _sort() {
        this.queue.sort((a, b) => (b.currentPriority - a.currentPriority) || (a.id - b.id));
    }
}

// 0x06: Global Registry
const sys = new MedicalPriorityQueue();
const LBL = { 
    urgencia: "Urgencia", 
    adulto_mayor: "Adulto mayor", 
    embarazo: "Embarazo", 
    discapacidad: "Discapacidad", 
    general: "General" 
};
let sel = null;

// 0x07: Initial Boot
function iniciarDia() {
    document.getElementById("pantalla-inicio").style.display = "none";
    document.getElementById("aplicacion-principal").style.display = "flex";
    UI.log("SYS_READY");
}

function selC(b) {
    document.querySelectorAll(".btn-categoria").forEach(x => x.classList.remove("btn-categoria--activo"));
    b.classList.add("btn-categoria--activo");
    sel = b.dataset.c;
}

// 0x08: Atomic Actions
function registrar() {
    const inp = document.getElementById("entrada-nombre");
    if (!sel || !inp.value) return;
    const p = sys.addPatient(inp.value, sel);
    UI.log(`IN: ${p.name} | P${p.currentPriority}`);
    inp.value = "";
    document.querySelectorAll(".btn-categoria").forEach(x => x.classList.remove("btn-categoria--activo"));
    sel = null;
    UI.upd();
}

function atender() {
    const p = sys.attendNext();
    if (p) {
        UI.log(`OUT: ${p.name}`);
        UI.upd();
    }
}

function aplicarAging() {
    const n = sys.applyAging();
    if (n > 0) {
        UI.log(`AGING_EVO: +${n}`);
        UI.upd();
    }
}

function cerrarDia() {
    if (sys.queue.length && !confirm("PENDING_TASKS_WARN")) return;
    document.getElementById("reporte-final").innerHTML = `
        <div class="reporte-final__header">REPORT_0x${new Date().getTime().toString(16).toUpperCase()}</div>
        <div class="reporte-final__fila"><span>Atendidos</span><span>${sys.attended.length}</span></div>
        <div class="reporte-final__fila"><span>Ciclos Aging</span><span>${sys.agingCycles}</span></div>
    `;
    document.getElementById("aplicacion-principal").style.display = "none";
    document.getElementById("pantalla-cierre").style.display = "flex";
}

function nuevoDia() { location.reload(); }

// 0x09: UI Sync Layer
const UI = {
    upd() {
        document.getElementById("contador-espera").textContent = sys.queue.length;
        document.getElementById("contador-atendidos").textContent = sys.attended.length;
        document.getElementById("contador-agings").textContent = sys.agingCycles;
        const box = document.getElementById("contenedor-cola"), empty = document.getElementById("cola-vacia");
        [...box.querySelectorAll(".tarjeta-paciente")].forEach(e => e.remove());
        if (!sys.queue.length) { empty.style.display = "flex"; return; }
        empty.style.display = "none";
        sys.queue.forEach((p, i) => {
            const el = document.createElement("article");
            el.className = `tarjeta-paciente ${i === 0 ? 'tarjeta-paciente--primero' : ''}`;
            el.innerHTML = `
                <div class="tarjeta-paciente__numero">${(i+1).toString().padStart(2,'0')}</div>
                <div class="tarjeta-paciente__informacion">
                    <div class="tarjeta-paciente__nombre">${p.name}</div>
                    <div class="tarjeta-paciente__meta">
                        <span class="tarjeta-paciente__etiqueta">${LBL[p.condition]}</span>
                        <span class="tarjeta-paciente__hora">${p.ts.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}</span>
                    </div>
                </div>
                <div class="tarjeta-paciente__prioridad-contenedor">
                    <span class="tarjeta-paciente__prioridad">P${p.currentPriority}</span>
                    <span class="tarjeta-paciente__espera">${p.waitTime}m_wait</span>
                </div>`;
            box.appendChild(el);
        });
    },
    log(m) {
        const l = document.getElementById("registro-log"), e = document.createElement("div");
        e.className = "registro-log__entrada"; e.textContent = `> 0x_${m}`;
        l.insertBefore(e, l.firstChild);
        if (l.children.length > 15) l.removeChild(l.lastChild);
    }
};

document.getElementById("entrada-nombre").addEventListener("keydown", e => e.key === "Enter" && registrar());
