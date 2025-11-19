import { all, put, takeEvery } from "redux-saga/effects";
import {
  resetResultReducer,
  uploadRequestEditErrorReducer,
  uploadRequestEditReducer,
  uploadRequestEditSuccessReducer,
  parkStatusEditErrorReducer,
  parkStatusEditReducer,
  parkStatusEditSuccessReducer
} from "./requestEditReducer";
import { AxiosResponse } from "axios";
import { RequestEditActionType } from "./requestEditAction";
import { ParkingService } from "../../../../core/service/ParkingService";
import { ParkingModel } from "../../../../core/models/ParkingModel";

const RequestEditService = ParkingService.getInstance();

type requestEditAction = {
  type: string;
  payload: {
    requestEdit: ParkingModel;
  };
  id: string
};

type parkingStatusAction = {
  type: string;
  payload: {
    mail: string;
    placa: string,
    tipoCarro: string
  };
  id: string
};

export function* resetrequestEditSaga(action: any) {
  yield put(resetResultReducer(action));
}
export function* uploadrequestEditNewSaga(action: requestEditAction) {
  yield put(uploadRequestEditReducer(action.payload.requestEdit));
  try {
    console.log("Saga ID:", action.id);
    const response: AxiosResponse<any> =
      yield RequestEditService.editParking(action.payload.requestEdit, action.id);
    yield put(uploadRequestEditSuccessReducer(response.data));
  } catch (ex: any) {
    let message = "Ha ocurrido un error inesperado";
    if (ex.response && ex.response.data && ex.response.data.error) {
      message = ex.response.data.error; // El mensaje del backend directo
    } else if (ex.message) {
      message = ex.message;
    }
    yield put(uploadRequestEditErrorReducer({ error: true, messageUser: message }));

  }
}

export function* parkingStatusEditNewSaga(action: parkingStatusAction) {
  yield put(parkStatusEditReducer(action.payload));
  try {
    console.log("Saga PARKING ID:", action.id);
    const response: AxiosResponse<any> =
      yield RequestEditService.editParkingStatus(action.payload.mail, action.payload.placa, action.payload.tipoCarro, action.id);
    yield put(parkStatusEditSuccessReducer(response.data));
  } catch (ex: any) {
    let message = "Ha ocurrido un error inesperado";
    if (ex.response && ex.response.data && ex.response.data.error) {
      message = ex.response.data.error; // El mensaje del backend directo
    } else if (ex.message) {
      message = ex.message;
    }
    yield put(parkStatusEditErrorReducer({ error: true, messageUser: message }));

  }
}
export function* watchrequestEditAsync() {
  yield all([
    takeEvery(RequestEditActionType.RESET_ACTION, resetrequestEditSaga),
    takeEvery(RequestEditActionType.EDIT_PARKING_STATUS_REQUEST_EDIT_ACTION, parkingStatusEditNewSaga),

    takeEvery(
      RequestEditActionType.UPLOAD_REQUEST_EDIT_ACTION,
      uploadrequestEditNewSaga
    ),
  ]);
}
