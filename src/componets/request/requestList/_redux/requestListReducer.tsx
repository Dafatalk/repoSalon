import { createSlice } from "@reduxjs/toolkit";
import { RequestModel } from "../../../../core/models/RequestModel";
import { ResultModel } from "../../../../core/redux/resultModel";
import { ParkingModel, ParkingUserModel } from "../../../../core/models/ParkingModel";

export const REQUEST_LIST_REDUCER_NAME = "requestListReducer";

export interface RequestListReducerModel {
  requestList: Array<RequestModel>; //AS A RequestListMODEL
  userStatus: ParkingUserModel | undefined | ParkingUserModel[]
  parking: ParkingModel | undefined
  result: ResultModel; //AS A RESULT MODEL
}

export const requestListSlice = createSlice({
  name: REQUEST_LIST_REDUCER_NAME,
  initialState: {
    requestList: {},
    userStatus: undefined,
    parking: undefined,
    result: {},
  } as RequestListReducerModel,
  reducers: {
    resetResultReducer: (state, action) =>
      ({
        ...state,
        requestList: {},
        result: {
          action,
          error: false,
        },
      }) as RequestListReducerModel,
    RequestListReducer: (state, action) =>
      ({
        ...state,
        result: {
          action,
          error: false,
        },
      }) as RequestListReducerModel,
    RequestListSuccessReducer: (state, action) =>
      ({
        ...state,
        result: {
          list: action.payload,
          action,
          error: false,
          messageUser: "The requestList succesfully",
        },
      }) as RequestListReducerModel,
    RequestListErrorReducer: (state, action) =>
      ({
        ...state,
        result: {
          action,
          error: true,
          messageUser: action.payload.response.data.message,
        },

      }) as RequestListReducerModel,
    getUserStatusReducer: (state, action) =>
      ({
        ...state,
        result: {
          action,
          error: false,
        },
      }) as RequestListReducerModel,
    getUserStatusSuccessReducer: (state, action) =>
      ({
        ...state,
        userStatus: action.payload,
        result: {
          action,
          error: false,
          messageUser: "Usuario obtenido correctamente",
        },
      }) as RequestListReducerModel,
    getUserStatusErrorReducer: (state, action) =>
      ({
        ...state,
        result: {
          action,
          error: true,
          messageUser: action.payload.response.data.message,
        },

      }) as RequestListReducerModel,

    getParkingByIdReducer: (state, action) =>
      ({
        ...state,
        result: {
          action,
          error: false,
        },
      }) as RequestListReducerModel,
    getParkingByIdSuccessReducer: (state, action) =>
      ({
        ...state,
        parking: action.payload,
        result: {
          action,
          error: false,
          messageUser: "Parking Obtenido",
        },
      }) as RequestListReducerModel,
    getParkingByIdErrorReducer: (state, action) =>
      ({
        ...state,
        result: {
          action,
          error: true,
          messageUser: action.payload.response.data.message,
        },

      }) as RequestListReducerModel,
  },
});

// Action creators are generated for each case reducer function
export const {
  resetResultReducer,
  RequestListErrorReducer,
  RequestListReducer,
  RequestListSuccessReducer,
  getUserStatusErrorReducer,
  getUserStatusReducer,
  getUserStatusSuccessReducer,
  getParkingByIdErrorReducer,
  getParkingByIdReducer,
  getParkingByIdSuccessReducer
} = requestListSlice.actions;

export default requestListSlice.reducer;
