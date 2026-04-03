export interface Marca {
    id: number;
    nombre: string;
}

export interface Bus {
    id: number;
    numeroBus: number;
    placa: string;
    fechaCreacion: string;
    caracteristicas: string;
    activo: boolean;
    marca: Marca;
}

export interface RespuestaPaginada<T> {
    content: T[];
    totalPages: number;
    totalElements: number;
    number: number;
    first: boolean;
    last: boolean;
}