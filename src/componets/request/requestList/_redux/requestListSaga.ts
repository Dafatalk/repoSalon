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
  getUserStatusErrorReducer
} from "./requestListReducer";
import { AxiosResponse } from "axios";
import { RequestListActionType } from "./requestListAction";
import { UserExtraModel } from "../../../../core/models/UserExtraModel";
import { ParkingService } from "../../../../core/service/ParkingService";
import { ParkingUserModel } from "../../../../core/models/ParkingModel";

const RequestListService = ParkingService.getInstance(); //services than you did

type requestListAction = {
  type: string;
  payload: {
    requestList: Array<UserExtraModel>; //as a RequestListModel
  };
};

type parkingUserAction = {
  type: string;
  payload: {
    mail: string
  };
};

export function* resetrequestListSaga(action: any) {
  yield put(resetResultReducer(action));
}
export function* requestListNewSaga(action: requestListAction) {
  yield put(RequestListReducer(action.payload.requestList));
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

export function* watchrequestListAsync() {
  yield all([
    takeEvery(RequestListActionType.RESET_ACTION, resetrequestListSaga),
    takeEvery(RequestListActionType.REQUEST_LIST_ACTION, requestListNewSaga),
    takeEvery(RequestListActionType.GET_USER_STATUS_ACTION, getUserStatusSaga),
  ]);
}
