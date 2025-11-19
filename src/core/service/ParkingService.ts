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
    private getParkingUSer = `${this.PAHT_URI}/parkingUser`;

    private deletRequestEndPoint = `${this.PAHT_URI}`;
    private editRequestEndPoint = `${this.PAHT_URI}`;
    private editParkingStatusEndPoint = `${this.PAHT_URI}/parkingStatus`;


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
        userName: string, horarioEntrada: Date, id: string
    ): Promise<AxiosResponse<any>> {
        try {
            const body = {
                userName: userName,
                horarioEntrada: horarioEntrada
            }
            return axios.put<any>(`${this.editParkingStatusEndPoint}/${id}`, body);
        } catch (error: any) {
            console.error(error);
            return Promise.reject(error.response?.data || error.message || error);
        }
    }
    public getParkingUser(mail: string): Promise<AxiosResponse<ParkingUserModel>> {
        try {
            return axios.get<ParkingUserModel>(`${this.getParkingUSer}/${mail}`);
        } catch (error) {
            console.error(error);
            throw error;
        }
    }

}
