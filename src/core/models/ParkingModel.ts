
export interface ParkingModel {
    id?: string;
    nombreParqueadero: string;
    direccionParqueadero: string;
    numeroSeldas: number;
    ciudadResidencia: string;
    tarifa: number;

}
export interface ParkingCreateModel {
    nombreParqueadero: string;
    direccionParqueadero: string;
    numeroSeldas: number;
    ciudadResidencia: string;
    tarifa: number;
}


export interface ParkingUserModel {
    id: string;
    idParqueadero: string;
    emailUsuario: string;
    placa: string;
    tipoVehiculo: string;
    ciudad: string;

}


