import { useEffect, useState } from "react";
import { fetchPatients, getPatientProfile, updatePatient } from "../services/patientService";

export const usePatients = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadPatients = async () => {
    setLoading(true);
    try {
      const response = await fetchPatients();
      console.log(response.data);
      setPatients(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPatients();
  }, []);

  return { patients, loading, error };
};

export const usePatientProfile = () => {

  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadPatientProfile = async () => {
    setLoading(true);
    try {
      const response = await getPatientProfile();
      setPatient(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPatientProfile();
  }, []);

  return { patient, loading, error, refetch:loadPatientProfile };
};

export const useUpdatePatient = () => {

  const [loadingUpdate, setLoadingUpdate] = useState(false);
  const [errorUpdate, setErrorUpdate] = useState(null);

  const editPatient = async (values) => {
      setLoadingUpdate(true);
      setErrorUpdate(null);
      try {
        await updatePatient(values);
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

  return { loadingUpdate, errorUpdate,setErrorUpdate ,editPatient };
};