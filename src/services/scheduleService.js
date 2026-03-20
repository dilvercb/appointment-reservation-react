import { privateApi } from "./api";

export const saveSchedule = (data) => privateApi.post('/schedule/save',data);
export const fetchSchedule = () => privateApi.get('/schedule/findByDoctor');