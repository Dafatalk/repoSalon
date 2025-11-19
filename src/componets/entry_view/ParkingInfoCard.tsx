import { Button, Card, Typography } from "@mui/material";
import { ParkingUserModel } from "../../core/models/ParkingModel";

interface Props {
    parkingUser: ParkingUserModel
}

export const ParkingUserNotice = ({ parkingUser }: Props) => (

    <Card sx={{ p: 3, mb: 3, background: "#ffe" }}>
        <Typography variant="h6">¡Tienes una reserva activa!</Typography>
        <Typography>Parqueadero: {parkingUser.parkingId}</Typography>
        <Typography>Correo: {parkingUser.mail}</Typography>
        <Typography>Dirección del parqueadero: {parkingUser.direccion}</Typography>
        <Typography>
            Horario de entrada:{" "}
            {parkingUser.horarioEntrada
                ? new Date(parkingUser.horarioEntrada).toLocaleString()
                : "No establecido"}
        </Typography>
        <Button
            color="error"
            variant="contained"
            sx={{ mt: 2 }}
        // onClick={... lógica para cancelar ...}
        >
            Cancelar reserva
        </Button>
    </Card>
);
