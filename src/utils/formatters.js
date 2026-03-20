export function formatearFechaCorta(fechaString) {
    const [anio, mes, dia] = fechaString.split("-");
    const mesesCortos = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
    return `${parseInt(dia)} ${mesesCortos[parseInt(mes) - 1]}`;
}

export function formatearHoraRango(horaString) {
    const [hora, minutos, segundos] = horaString.split(":").map(Number);
    const horaFin = (hora + 1) % 24;

    return `${hora} - ${horaFin} hrs`;
}

export function formatDayToSpanish(day) {
const daysMap = {
  MONDAY: "Lunes",
  TUESDAY: "Martes",
  WEDNESDAY: "Miércoles",
  THURSDAY: "Jueves",
  FRIDAY: "Viernes",
  SATURDAY: "Sábado",
  SUNDAY: "Domingo",
};

  return daysMap[day] || day;
}

export function formatDate(date) {
  if (!date) return "";
  const dateObj = new Date(date + "T00:00:00");
  return dateObj.toLocaleDateString("es-ES", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

