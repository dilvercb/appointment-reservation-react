import * as Yup from 'yup';

export const loginSchema = Yup.object({
    username: Yup.string()
        .trim()
        .email('*Email inválido')
        .required('*El email es obligatorio'),
    password: Yup.string()
        .trim()
        .required('*El password es obligatorio'),
});

const patientSchema = {
    name: Yup.string()
        .trim()
        .required('*El nombre es obligatorio'),
    lastName: Yup.string()
        .trim()
        .required('*El apellido es obligatorio'),
    username: Yup.string()
        .trim()
        .email('*Email inválido')
        .required('*El email es obligatorio'),
    dateOfBirth: Yup.date()
        .max(new Date(), '*La fecha no puede ser en el futuro')
        .required('*La fecha de nacimiento es obligatoria'),
    phone: Yup.string()
        .trim()
        .required('*El teléfono es obligatorio'),
    medicalHistory: Yup.string().notRequired()
};

export const registerSchema = Yup.object({
    ...patientSchema,
    password: Yup.string()
        .trim()
        .required('*El password es obligatorio'),
});

export const updatePatientSchema = Yup.object({
    ...patientSchema,
    password: Yup.string().notRequired()
});

export const specialtySchema = Yup.object({
    name: Yup.string()
        .trim()
        .required('*El nombre es obligatorio'),
});

const doctorSchema = {
    name: Yup.string()
        .trim()
        .required('*El nombre es obligatorio'),
    lastName: Yup.string()
        .trim()
        .required('*El apellido es obligatorio'),
    username: Yup.string()
        .trim()
        .email('*Email inválido')
        .required('*El email es obligatorio'),
    licenseNumber: Yup.string()
        .trim()
        .required('*El número de licencia es obligatorio'),
    idSpecialty: Yup.string()
        .required('La especialidad es obligatoria')
};

export const createDoctorSchema =  Yup.object({
    ...doctorSchema,
    password: Yup.string()
    .trim()
    .required('*La constraseña es obligatoria')
});

export const updateDoctorSchema =  Yup.object({
    ...doctorSchema,
    password: Yup.string().notRequired()
});