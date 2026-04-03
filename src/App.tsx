import { useState, useEffect } from 'react';
import type { Bus } from './types/bus';
import { obtenerBusesPaginados, obtenerDetalleBus } from './services/busService';
import { BusTable } from './components/BusTable';

function App() {
  const [buses, setBuses] = useState<Bus[]>([]);
  const [page, setPage] = useState<number>(0);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [cargando, setCargando] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    cargarBuses(page);
  }, [page]);

  const cargarBuses = async (pageNumber: number) => {
    try {
      setCargando(true);
      const data = await obtenerBusesPaginados(pageNumber, 10);
      setBuses(data.content);
      setTotalPages(data.totalPages);
    } catch (err) {
      setError('Hubo un problema al cargar los datos.');
      console.error(err);
    } finally {
      setCargando(false);
    }
  };

  const handleVerDetalle = async (id: number) => {
    try {
      const bus = await obtenerDetalleBus(id);
      alert(`🚍 DETALLE DEL BUS \n\nID: ${bus.id}\nNúmero: ${bus.numeroBus}\nPlaca: ${bus.placa}\nMarca: ${bus.marca.nombre}\nCaracterísticas: ${bus.caracteristicas}\nEstado: ${bus.activo ? 'Activo' : 'Inactivo'}`);
    } catch (err) {
      alert('No se pudo obtener el detalle del bus');
      console.error(err);
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '1000px', margin: '0 auto' }}>
      <h1>Gestión de Buses</h1>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {cargando && buses.length === 0 ? (
        <p>Cargando información desde el servidor...</p>
      ) : (
        <BusTable 
          buses={buses} 
          page={page} 
          totalPages={totalPages} 
          onPageChange={setPage} 
          onVerDetalle={handleVerDetalle} 
        />
      )}
    </div>
  );
}

export default App;