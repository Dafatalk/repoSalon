// 1. Template Cramercase
// 2. template in minus
// 3. template in MAYUS
import { all, put, takeEvery } from "redux-saga/effects";
import {
  resetResultReducer,
  RequestListErrorReducer,
  RequestListReducer,
  RequestListSuccessReducer,
  getUserStatusReducer,
  getUserStatusSuccessReducer,
  getUserStatusErrorReducer,
  getParkingByIdErrorReducer,
  getParkingByIdReducer,
  getParkingByIdSuccessReducer
} from "./requestListReducer";
import { AxiosResponse } from "axios";
import { RequestListActionType } from "./requestListAction";
import { ParkingService } from "../../../../core/service/ParkingService";
import { ParkingModel, ParkingUserModel } from "../../../../core/models/ParkingModel";

const RequestListService = ParkingService.getInstance(); //services than you did

type requestListAction = {
  type: string;
  payload: {
    city: string; //as a RequestListModel
  };
};

type parkingUserAction = {
  type: string;
  payload: {
    mail: string
  };
};
type parkingByIdAction = {
  type: string;
  payload: {
    id: string
  };
};

export function* resetrequestListSaga(action: any) {
  yield put(resetResultReducer(action));
}
export function* getParkingsByCitySaga(action: requestListAction) {
  yield put(RequestListReducer(action.payload.city));
  try {
    const response: AxiosResponse<Array<any>> =
      yield RequestListService.getParkingsByCity(action.payload.city);
    console.log('RESPONSE', response);

    // console.log(response);
    //@ts-ignore
    yield put(RequestListSuccessReducer(response.data));
  } catch (ex) {
    yield put(RequestListErrorReducer(ex));
    console.log("ERROR:");
  }
}
export function* requestListNewSaga(action: requestListAction) {
  yield put(RequestListReducer(action.payload.city));
  try {
    const response: AxiosResponse<Array<any>> =
      yield RequestListService.getParkings();
    console.log('RESPONSE', response);

    // console.log(response);
    //@ts-ignore
    yield put(RequestListSuccessReducer(response.data));
  } catch (ex) {
    yield put(RequestListErrorReducer(ex));
    console.log("ERROR:");
  }
}
export function* getUserStatusSaga(action: parkingUserAction) {
  yield put(getUserStatusReducer(action.payload.mail));
  try {
    const response: AxiosResponse<ParkingUserModel> =
      yield RequestListService.getParkingUser(action.payload.mail);
    // console.log(response);
    //@ts-ignore
    yield put(getUserStatusSuccessReducer(response.data));
  } catch (ex) {
    yield put(getUserStatusErrorReducer(ex));
  }
}

export function* getParkingByIdSaga(action: parkingByIdAction) {
  yield put(getParkingByIdReducer(action.payload.id));
  try {
    const response: AxiosResponse<ParkingModel> =
      yield RequestListService.getById(action.payload.id);
    // console.log(response);
    //@ts-ignore
    yield put(getParkingByIdSuccessReducer(response.data));
  } catch (ex) {
    yield put(getParkingByIdErrorReducer(ex));
  }
}

export function* watchrequestListAsync() {
  yield all([
    takeEvery(RequestListActionType.RESET_ACTION, resetrequestListSaga),
    takeEvery(RequestListActionType.REQUEST_LIST_ACTION, requestListNewSaga),
    takeEvery(RequestListActionType.PARKING_BY_CITY_ACTION, getParkingsByCitySaga),
    takeEvery(RequestListActionType.PARKING_BY_ID_ACTION, getParkingByIdSaga),

    takeEvery(RequestListActionType.GET_USER_STATUS_ACTION, getUserStatusSaga),

  ]);
}
