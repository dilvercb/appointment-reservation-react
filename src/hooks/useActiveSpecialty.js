import { useEffect, useState } from "react";
import { fetchActiveSpecialties } from "../services/specialtyService";

export const useActiveSpecialties = () => {

  const [activeSpecialties, setActiveSpecialties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadActiveSpecialties = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetchActiveSpecialties();
      setActiveSpecialties(response.data);
    } catch (err) {
      setError(!err.response ? 'Error de red' : 'Ocurrió un error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadActiveSpecialties();
  }, []);

  return { activeSpecialties, loading, error, refetch: loadActiveSpecialties };
};
