import { ParkingModel } from "../../../../core/models/ParkingModel";

export enum RequestAddActionType {
  UPLOAD_REQUEST_ACTION = "requestAddReducer/uploadAction",
  SAVE_CAR_DATA_ACTION = "requestAddReducer/carDataAction",

  RESET_ACTION = "requestAddReducer/resetAction",
}

const requestAddActions = {
  uploadRequestAction: (newRequest: ParkingModel) => ({
    type: RequestAddActionType.UPLOAD_REQUEST_ACTION,
    payload: { newRequest },
  }),
  saveCarDataAction: (placa: string, tipoCarro: string, ciudad: string) => ({
    type: RequestAddActionType.SAVE_CAR_DATA_ACTION,
    payload: { placa, tipoCarro, ciudad },
  }),

  resetAction: () => ({
    type: RequestAddActionType.RESET_ACTION,
    payload: null,
  }),
};

export const { uploadRequestAction, resetAction, saveCarDataAction } = requestAddActions;
