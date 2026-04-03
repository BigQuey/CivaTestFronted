import type { Bus } from '../types/bus';
import { formatearFecha } from '../utils/dateFormat';
import './BusTable.css';

interface BusTableProps {
    buses: Bus[];
    page: number;
    totalPages: number;
    onPageChange: (newPage: number) => void;
    onVerDetalle: (id: number) => void;
}

export const BusTable = ({ buses, page, totalPages, onPageChange, onVerDetalle }: BusTableProps) => {
    if (buses.length === 0) {
        return <p>No hay buses registrados en el sistema.</p>;
    }

    return (
        <div className="bus-table-wrapper">
            <div className="bus-table-container">
                <table className="bus-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Número</th>
                            <th>Placa</th>
                            <th>Fecha Creación</th>
                            <th>Marca</th>
                            <th>Estado</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {buses.map((bus) => (
                            <tr key={bus.id}>
                                <td>{bus.id}</td>
                                <td>{bus.numeroBus}</td>
                                <td>{bus.placa}</td>
                                <td>{formatearFecha(bus.fechaCreacion)}</td>
                                <td>{bus.marca.nombre}</td>
                                <td>
                                    <span className={`status-badge ${bus.activo ? 'status-active' : 'status-inactive'}`}>
                                        {bus.activo ? 'Activo' : 'Inactivo'}
                                    </span>
                                </td>
                                <td>
                                    <button
                                        onClick={() => onVerDetalle(bus.id)}
                                        className="action-btn"
                                    >
                                        Ver Detalle
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="pagination-controls">
                <button
                    disabled={page === 0}
                    onClick={() => onPageChange(page - 1)}
                    className="pagination-btn"
                >
                    Anterior
                </button>
                <span className="pagination-info">Página {page + 1} de {totalPages}</span>
                <button
                    disabled={page >= totalPages - 1}
                    onClick={() => onPageChange(page + 1)}
                    className="pagination-btn"
                >
                    Siguiente
                </button>
            </div>
        </div>
    );
};