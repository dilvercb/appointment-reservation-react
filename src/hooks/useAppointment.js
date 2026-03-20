import { useEffect, useState } from "react";
import { fetchDoctorAppointments, fetchPatientAppointments, saveAppointment } from "../services/appointmentService";
import { useNavigate } from "react-router-dom";

export const usePatientAppointments = () => {

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadPatientAppointments = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetchPatientAppointments();
      console.log(response.data);
      setAppointments(response.data);
    } catch (err) {
      setError(!err.response ? 'Error de red' : 'Ocurrió un error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPatientAppointments();
  }, []);

  return { appointments, loading, error };
};

export const useDoctorAppointments = () => {

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadDoctorAppointments = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetchDoctorAppointments();
      console.log(response.data);
      setAppointments(response.data);
    } catch (err) {
      setError(!err.response ? 'Error de red' : 'Ocurrió un error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDoctorAppointments();
  }, []);

  return { appointments, loading, error };
};

export const useSaveAppointment = () => {

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const addAppointment = async (appointment) => {
    try {
      setLoading(true);
      setError(null);
      const response = await saveAppointment(appointment);
      console.log(response.data);
      navigate('/patientAppointments', { replace: true });
    } catch (err) {
      setError("Solo pacientes pueden reservar cita");
      console.log(err)
    } finally {
      setLoading(false);
    }
  };

  return { addAppointment, loading, error };
};