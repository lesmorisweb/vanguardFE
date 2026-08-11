import axios from 'axios';

// Instancia base de Axios apuntando al backend
const api = axios.create({
  baseURL: 'http://localhost:3000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Asegúrate de que tenga el 'export' exactamente así al inicio:
export const obtenerProyeccionIA = async (ingresoEstimado: number) => {
  try {
    const respuesta = await api.post('/ia/generar-informe', { ingresoEstimado });
    return respuesta.data;
  } catch (error) {
    console.error('Error conectando con el motor de IA:', error);
    throw error;
  }
};
