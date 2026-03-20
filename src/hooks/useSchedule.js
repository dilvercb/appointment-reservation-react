import { useEffect, useState } from "react";
import { fetchSchedule, saveSchedule } from "../services/scheduleService";

export const useCreateSchedule = () => {

  const [loadingCreate, setLoadingCreate] = useState(false);
  const [errorCreate, setErrorCreate] = useState(null);

  const addSchedule = async (schedule) => {
    try {
      setLoadingCreate(true);
      setErrorCreate(null);
      const response = await saveSchedule(schedule);
      console.log(response.data);
    } catch (err) {
      setErrorCreate(!err.response ? 'Error de red' : 'Ocurrió un error');
      throw err;
    } finally {
      setLoadingCreate(false);
    }
  };

  return { addSchedule, loadingCreate, errorCreate,setErrorCreate };
}

export const useSchedule = () => {
  const [schedule, setSchedule] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadSchedule = async () => {
    setLoading(true);
    try {
      const response = await fetchSchedule();
      setSchedule(response.data);
    } catch (err) {
      setError(!err.response ? 'Error de red' : 'Ocurrió un error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSchedule();
  }, []);

  return { schedule, loading, error, refetch: loadSchedule };
}