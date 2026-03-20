import { useEffect, useState } from "react";
import { createDoctor, fetchDoctors, fetchDoctorsBySpecialty, updateDoctor } from "../services/doctorService";

export const useDoctors = () => {

  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadDoctors = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetchDoctors();
      setDoctors(response.data);
    } catch (err) {
      setError(!err.response ? 'Error de red' : 'Ocurrió un error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDoctors();
  }, []);

  return { doctors, loading, error, refetch:loadDoctors };
};

export const useDoctorsBySpecialty = (specialtyId) => {

  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadDoctorsBySpecialty = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetchDoctorsBySpecialty(specialtyId);
      console.log(response.data);
      setDoctors(response.data);
    } catch (err) {
      setError(!err.response ? 'Error de red' : 'Ocurrió un error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDoctorsBySpecialty();
  }, []);

  return { doctors, loading, error };
};

export const useCreateDoctor = () => {

  const [loadingCreate, setLoadingCreate] = useState(false);
  const [errorCreate, setErrorCreate] = useState(null);
  
    const addDoctor = async (values) => {
        setLoadingCreate(true);
        setErrorCreate(null);
        try {
          const response = await createDoctor(values);
          console.log(response.data);
        } catch (err) {
          if (!err.response) {
              setErrorCreate('Error de red');
          } else if (err.response.status === 409) {
              setErrorCreate('El email ya existe');
          } else {
              setErrorCreate('Ocurrió un error');
          }
          throw err;
        } finally {
          setLoadingCreate(false);
        }  
    };
  
    return { loadingCreate, errorCreate,setErrorCreate,addDoctor };
};

export const useUpdateDoctor = () => {

  const [loadingUpdate, setLoadingUpdate] = useState(false);
  const [errorUpdate, setErrorUpdate] = useState(null);

  const editDoctor = async (id,values) => {
      setLoadingUpdate(true);
      setErrorUpdate(null);
      try {
        await updateDoctor(id,values);
      } catch (err) {
        if (!err.response) {
            setErrorUpdate('Error de red');
        } else if (err.response.status === 409) {
            setErrorUpdate('El email ya existe');
        } else {
            setErrorUpdate('Ocurrió un error');
        }
        throw err;
      } finally {
        setLoadingUpdate(false);
      }  
  };

  return { loadingUpdate, errorUpdate,setErrorUpdate ,editDoctor };
};