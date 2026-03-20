import { privateApi } from "./api";

export const fetchPatientAppointments = () => privateApi.get('/appointment/findByPatient');
export const fetchDoctorAppointments = () => privateApi.get('/appointment/findByDoctor');
export const saveAppointment = (data) => privateApi.post('/appointment/save',data);