import { ParkingModel } from "../../../../core/models/ParkingModel";

export enum RequestEditActionType {
  UPLOAD_REQUEST_EDIT_ACTION = "requestEditReducer/uploadAction",
  EDIT_PARKING_STATUS_REQUEST_EDIT_ACTION = "requestEditReducer/editParkingAction",

  RESET_ACTION = "requestEditReducer/resetAction",
}

const requestEditActions = {
  uploadRequestEditAction: (requestEdit: ParkingModel, id: string) => ({
    type: RequestEditActionType.UPLOAD_REQUEST_EDIT_ACTION,
    payload: { requestEdit },
    id: id,
  }),
  userEditParkStatusAction: (mail: string, id: string, placa: string, tipoCarro: string) => ({
    type: RequestEditActionType.EDIT_PARKING_STATUS_REQUEST_EDIT_ACTION,
    payload: { mail, placa, tipoCarro },
    id: id,
  }),
  resetAction: () => ({
    type: RequestEditActionType.RESET_ACTION,
    payload: null,
  }),
};

export const { uploadRequestEditAction, resetAction, userEditParkStatusAction } = requestEditActions;
