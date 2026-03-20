import { useEffect, useState } from "react";
import { fetchAvailableSlots } from "../services/availableSlotService";

export const useAvailableSlotsByDoctor = (doctorId) => {

  const [availableSlots, setAvailableSlots] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadAvailableSlotsByDoctor = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetchAvailableSlots(doctorId);
      console.log(response);
      setAvailableSlots(response.data);
    } catch (err) {
      setError(!err.response ? 'Error de red' : 'Ocurrió un error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAvailableSlotsByDoctor();
  }, []);

  return { availableSlots, loading, error };
};