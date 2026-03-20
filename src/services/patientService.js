import { privateApi } from "./api";

export const fetchPatients = () => privateApi.get('/patient/findAll');
export const getPatientProfile = () => privateApi.get('/patient/profile');
export const updatePatient = (data) => privateApi.put('/patient/update',data);