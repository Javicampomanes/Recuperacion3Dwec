// Productos concretos (Objetos) 
class ItemSoftware {
    constructor(id, nombre) {
        this.id = id;
        this.nombre = nombre;
        this.tipo = "Software";
        this.icono = "💻";
    }
}

class ItemHardware {
    constructor(id, nombre) {
        this.id = id;
        this.nombre = nombre;
        this.tipo = "Hardware";
        this.icono = "🔌";
    }
}

// Patrón Abstract Factory 
export class ContentFactory {
    createItem(tipo, nombre) {
        const id = Date.now();
        if (tipo === 'Software') return new ItemSoftware(id, nombre);
        if (tipo === 'Hardware') return new ItemHardware(id, nombre);
        return { id, nombre, tipo: 'Genérico', icono: '📦' };
    }
}