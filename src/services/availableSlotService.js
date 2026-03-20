import { publicApi } from "./api";

export const fetchAvailableSlots = (doctorId) => publicApi.get(`/availableSlot/findByDoctor/${doctorId}`);