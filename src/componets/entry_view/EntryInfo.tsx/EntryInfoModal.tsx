import React from "react";
import { Modal, Box, Typography, TextField, Button, MenuItem } from "@mui/material";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useDispatch } from "react-redux";
import { saveCarDataAction } from "../../request/requestAdd/_redux/requestAddAction";
import { useAuth } from "../../../core/hooks/useAuth";
import { useNavigate } from "react-router-dom";

interface ModalVehiculoProps {
    open: boolean;
    onClose: () => void;
}

const tipos = [
    { value: "carro", label: "Carro" },
    { value: "moto", label: "Moto" },
    { value: "camioneta", label: "Camioneta" },
    { value: "bicicleta electrica", label: "Bicicleta eléctrica" },
];

const validationSchema = Yup.object({
    placa: Yup.string()
        .matches(/^[A-Z]{3}\d{3}$/, "Placa inválida, formato esperado: XXX-999")
        .required("Placa requerida"),
    tipoVehiculo: Yup.string().required("Selecciona un tipo de vehículo"),
    ciudadUsuario: Yup.string().required("Ciudad requerida"),
});

export const ModalVehiculo: React.FC<ModalVehiculoProps> = ({ open, onClose }) => {
    const dispatch = useDispatch();
    const { logout } = useAuth();
    const navigate = useNavigate();
    const handleSubmit = (values: { placa: string; tipoVehiculo: string; ciudadUsuario: string }) => {
        dispatch(saveCarDataAction(values.placa, values.tipoVehiculo, values.ciudadUsuario));
        onClose();
        navigate("/parking-data");

    };

    const handleClose = () => {
        onClose();
        logout();
        navigate("/", { replace: true });
    }

    return (
        <Modal open={open} onClose={onClose}>
            <Box
                sx={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    bgcolor: "#232323",
                    color: "#fff",
                    boxShadow: 24,
                    borderRadius: 1,
                    p: 4,
                    minWidth: 340,
                }}
            >
                <Typography variant="h6" marginBottom={2}>
                    Ingresa tus datos del vehículo
                </Typography>
                <Formik
                    initialValues={{ placa: "", tipoVehiculo: "", ciudadUsuario: "" }}
                    validationSchema={validationSchema}
                    onSubmit={handleSubmit}
                >
                    {({ isSubmitting, isValid }) => (
                        <Form>
                            <Field
                                as={TextField}
                                fullWidth
                                label="Placa"
                                name="placa"
                                variant="outlined"
                                margin="dense"
                                color="primary"
                                sx={{ background: "#fff", borderRadius: 1, mb: 1 }}
                                inputProps={{ maxLength: 8 }}
                            />
                            <ErrorMessage
                                name="placa"
                                render={(msg) => (
                                    <div style={{ color: "#f44336", fontSize: 13, marginBottom: 5 }}>{msg}</div>
                                )}
                            />

                            <Field
                                as={TextField}
                                fullWidth
                                select
                                label="Tipo de vehículo"
                                name="tipoVehiculo"
                                variant="outlined"
                                margin="dense"
                                sx={{ background: "#fff", borderRadius: 1, mb: 2 }}
                            >
                                {tipos.map((option) => (
                                    <MenuItem key={option.value} value={option.value}>
                                        {option.label}
                                    </MenuItem>
                                ))}
                            </Field>
                            <ErrorMessage
                                name="tipoVehiculo"
                                render={(msg) => (
                                    <div style={{ color: "#f44336", fontSize: 13, marginBottom: 12 }}>{msg}</div>
                                )}
                            />

                            <Field
                                as={TextField}
                                fullWidth
                                label="Ciudad en la que se encuentra el usuario"
                                name="ciudadUsuario"
                                variant="outlined"
                                margin="dense"
                                sx={{ background: "#fff", borderRadius: 1, mb: 2 }}
                            />
                            <ErrorMessage
                                name="ciudadUsuario"
                                render={(msg) => (
                                    <div style={{ color: "#f44336", fontSize: 13, marginBottom: 12 }}>{msg}</div>
                                )}
                            />

                            <Box sx={{ mt: 2, display: "flex", justifyContent: "flex-end", gap: 1 }}>
                                <Button onClick={handleClose} variant="text" color="secondary">
                                    Cancelar
                                </Button>
                                <Button type="submit" disabled={!isValid || isSubmitting} variant="contained" color="primary">
                                    Guardar
                                </Button>
                            </Box>
                        </Form>
                    )}
                </Formik>
            </Box>
        </Modal>
    );
};
