import axios, { AxiosResponse } from "axios";
import { ParkingCreateModel, ParkingModel, ParkingUserModel } from "../models/ParkingModel";

export class ParkingService {
    private PAHT_URI = "http://localhost:8081/uco-challenge/api/v1/parking";

    private static _instance: ParkingService;

    private constructor() { }
    public static getInstance() {
        if (!ParkingService._instance) {
            ParkingService._instance = new ParkingService();
        }
        return this._instance;
    }
    private saveRequestEndPoint = `${this.PAHT_URI}`;
    private getRequestEndPoint = `${this.PAHT_URI}`;
    private getRequestEndPointByCity = `${this.PAHT_URI}/buscarPorCiudad?ciudadId=`;

    private getParkingUSer = `${this.PAHT_URI}/buscar-por-email?email=`;
    private getParkingById = `${this.PAHT_URI}/`;


    private deletRequestEndPoint = `${this.PAHT_URI}`;
    private editRequestEndPoint = `${this.PAHT_URI}`;
    private createParkinguserEndPoint = `${this.PAHT_URI}/parqueaderousuario`;


    public saveParking(
        parking: ParkingCreateModel
    ): Promise<AxiosResponse<ParkingModel>> {
        try {

            return axios.post<ParkingModel>(this.saveRequestEndPoint, parking, {
            });
        } catch (error: any) {
            console.error(error);
            return Promise.reject(error.response?.data || error.message || error);
        }
    }

    public getParkings(): Promise<AxiosResponse<ParkingModel[]>> {
        try {
            return axios.get<ParkingModel[]>(this.getRequestEndPoint);
        } catch (error) {
            console.error(error);
            throw error;
        }
    }

    public deleteParking(id: string): Promise<AxiosResponse<any>> {
        try {
            console.log(id);
            return axios.delete<any>(`${this.deletRequestEndPoint}/${id}`);
        } catch (error) {
            console.error(error);
            throw error;
        }
    }

    public editParking(
        request: ParkingModel, id: string
    ): Promise<AxiosResponse<any>> {
        try {

            return axios.put<ParkingModel>(`${this.editRequestEndPoint}/${id}`, request);
        } catch (error: any) {
            console.error(error);
            return Promise.reject(error.response?.data || error.message || error);
        }
    }

    public editParkingStatus(
        mail: string, placa: string, tipoCarro: string
        , id: string
    ): Promise<AxiosResponse<any>> {
        try {
            const body = {
                idParqueadero: id,
                emailUsuario: mail,
                placa: placa,
                tipoVehiculo: tipoCarro

            }
            return axios.post<any>(`${this.createParkinguserEndPoint}`, body);
        } catch (error: any) {
            console.error(error);
            return Promise.reject(error.response?.data || error.message || error);
        }
    }
    public getParkingUser(mail: string): Promise<AxiosResponse<ParkingUserModel>> {
        try {
            return axios.get<ParkingUserModel>(`${this.getParkingUSer}${mail}`);
        } catch (error) {
            console.error(error);
            throw error;
        }
    }

    public getById(id: string): Promise<AxiosResponse<ParkingModel>> {
        try {
            return axios.get<ParkingModel>(`${this.getParkingById}${id}`);
        } catch (error) {
            console.error(error);
            throw error;
        }
    }
    public getParkingsByCity(city: string): Promise<AxiosResponse<ParkingModel[]>> {
        try {
            return axios.get<ParkingModel[]>(`${this.getRequestEndPointByCity}${city}`);
        } catch (error) {
            console.error(error);
            throw error;
        }
    }


}
