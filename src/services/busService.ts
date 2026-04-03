import type { Bus, RespuestaPaginada } from '../types/bus';

const API_URL = 'http://localhost:8080/bus';

const headers = new Headers();
headers.set('Authorization', 'Basic ' + btoa('admin:civa123'));

export const obtenerBusesPaginados = async (page: number = 0, size: number = 10): Promise<RespuestaPaginada<Bus>> => {

    const url = `${API_URL}?paginated=true&page=${page}&size=${size}`;

    const respuesta = await fetch(url, { method: 'GET', headers });
    if (!respuesta.ok) throw new Error('Error al obtener la lista de buses');
    return respuesta.json();
};

export const obtenerTodosLosBuses = async (): Promise<Bus[]> => {
    const respuesta = await fetch(API_URL, { method: 'GET', headers });
    if (!respuesta.ok) throw new Error('Error al obtener la lista de buses');
    return respuesta.json();
};

export const obtenerDetalleBus = async (id: number): Promise<Bus> => {
    const respuesta = await fetch(`${API_URL}/${id}`, { method: 'GET', headers });
    if (!respuesta.ok) throw new Error(`Error al obtener el bus con ID: ${id}`);
    return respuesta.json();
};