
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
    parkingId: string;
    mail: string;
    horarioEntrada: Date | null;
    nombre: string;
    direccion: string;
    ciudad: string;

}


