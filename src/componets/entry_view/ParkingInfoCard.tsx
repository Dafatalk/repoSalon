import { Button, Card, Typography } from "@mui/material";
import { ParkingModel, ParkingUserModel } from "../../core/models/ParkingModel";

interface Props {
    parkingUser: ParkingUserModel
    parking: ParkingModel | null
}

export const ParkingUserNotice = ({ parkingUser, parking }: Props) => (

    <Card sx={{ p: 3, mb: 3, background: "#ffe", pt: 10 }}>
        <Typography variant="h6">¡Tienes una reserva activa!</Typography>
        <Typography>Parqueadero: {parking?.nombreParqueadero}</Typography>
        <Typography>Usuario con Correo: {parkingUser.emailUsuario}</Typography>
        <Typography>Dirección del parqueadero: {parking?.direccionParqueadero}</Typography>
        <Typography>
            Horario de entrada: Siempre a las 7AM
        </Typography>
        <Typography>
            Horario de cierre: Siempre a las 11PM
        </Typography>
        {/* <Button
            color="error"
            variant="contained"
            sx={{ mt: 2 }}
        // onClick={... lógica para cancelar ...}
        >
            Cancelar reserva
        </Button> */}
    </Card>
);
