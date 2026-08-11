import { useState } from 'react';
import { obtenerProyeccionIA } from './api';

interface ResultadoIA {
  gastoProyectado: number;
  balanceNeto: number;
  informeTexto: string;
}

function App() {
  const [ingreso, setIngreso] = useState<number>(0);
  const [datosIA, setDatosIA] = useState<ResultadoIA | null>(null);
  const [cargando, setCargando] = useState<boolean>(false);

  const procesarPrediccion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (ingreso <= 0) return alert('Por favor ingresa un monto válido.');

    setCargando(true);
    try {
      const resultado = await obtenerProyeccionIA(ingreso);
      setDatosIA(resultado);
    } catch (err) {
      alert('No se pudo conectar con el servidor de IA. Asegúrate de tener el backend encendido.');
    } finally {
      setCargando(false);
    }
  };

  return (
    <div style={{ padding: '30px', fontFamily: 'sans-serif', maxWidth: '600px', margin: '0 auto' }}>
      <h2>📈 Vanguardier - Panel de Control Financiero IA</h2>
      <p>Simula escenarios futuros introduciendo tus estimaciones de ingresos.</p>

      {/* Formulario de Entrada */}
      <form onSubmit={procesarPrediccion} style={{ marginBottom: '30px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
          Ingresos Proyectados para el Siguiente Mes ($):
        </label>
        <input
          type="number"
          value={ingreso || ''}
          onChange={(e) => setIngreso(Number(e.target.value))}
          placeholder="Ej: 5000"
          style={{ padding: '10px', width: '70%', marginRight: '10px', fontSize: '16px' }}
        />
        <button 
          type="submit" 
          disabled={cargando}
          style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer', background: '#4CAF50', color: 'white', border: 'none', borderRadius: '4px' }}
        >
          {cargando ? 'Calculando...' : 'Consultar IA'}
        </button>
      </form>

      {/* Resultados e Informes */}
      {datosIA && (
        <div style={{ background: '#f9f9f9', padding: '20px', borderRadius: '8px', border: '1px solid #ddd' }}>
          <h3>📊 Resultados Calculados por el Motor</h3>
          <p><strong>Gasto Previsto por IA:</strong> ${datosIA.gastoProyectado}</p>
          <p><strong>Flujo Neto Estimado:</strong> ${datosIA.balanceNeto}</p>

          <h4>📝 Informe Ejecutivo Generado:</h4>
          <pre style={{ background: '#222', color: '#fff', padding: '15px', borderRadius: '5px', overflowX: 'auto', whiteSpace: 'pre-wrap' }}>
            {datosIA.informeTexto}
          </pre>
        </div>
      )}
    </div>
  );
}

export default App;
