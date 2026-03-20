import { useEffect, useState } from "react";
import { createSpecialty, fetchSpecialties, updateSpecialty } from "../services/specialtyService";

export const useSpecialties = () => {

  const [specialties,setSpecialties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadSpecialties = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetchSpecialties();
      setSpecialties(response.data);
    } catch (err) {
      setError(!err.response ? 'Error de red' : 'Ocurrió un error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSpecialties();
  }, []);

  return { specialties, loading, error, refetch:loadSpecialties };
};

export const useUpdateSpecialty = () => {

  const [loadingUpdate, setLoadingUpdate] = useState(false);
  const [errorUpdate, setErrorUpdate] = useState(null);

  const editSpecialty = async (id,values) => {
      setLoadingUpdate(true);
      setErrorUpdate(null);
      try {
        await updateSpecialty(id,values);
      } catch (err) {
        if (!err.response) {
            setErrorUpdate('Error de red');
        } else if (err.response.status === 409) {
            setErrorUpdate(`La especialidad ya existe.`);
        } else {
            setErrorUpdate('Ocurrió un error');
        }
        throw err;
      } finally {
        setLoadingUpdate(false);
      }  
  };

  return { loadingUpdate, errorUpdate,setErrorUpdate ,editSpecialty };
};

export const useCreateSpecialty = () => {

  const [loadingCreate, setLoadingCreate] = useState(false);
  const [errorCreate, setErrorCreate] = useState(null);

  const addSpecialty = async (values) => {
      setLoadingCreate(true);
      setErrorCreate(null);
      try {
        await createSpecialty(values);
      } catch (err) {
        if (!err.response) {
            setErrorCreate('Error de red');
        } else if (err.response.status === 409) {
            setErrorCreate(`La especialidad ya existe.`);
        } else {
            setErrorCreate('Ocurrió un error');
        }
        throw err;
      } finally {
        setLoadingCreate(false);
      }  
  };

  return { loadingCreate, errorCreate,setErrorCreate,addSpecialty };
};