import { createSlice } from "@reduxjs/toolkit";
import { ResultModel } from "../../../../core/redux/resultModel";
import { UserExtraModel } from "../../../../core/models/UserExtraModel";

export const REQUEST_NEW_REDUCER_NAME = "requestNewReducer";

export interface NewRequestReducerModel {
  newRequest: UserExtraModel;
  CarData: { placa: string; tipoCarro: string, ciudad: string } | null;
  result: ResultModel;
}

export const requestAddSlice = createSlice({
  name: REQUEST_NEW_REDUCER_NAME,
  initialState: {
    newRequest: {},
    CarData: {},
    result: {},
  } as NewRequestReducerModel,
  reducers: {
    resetResultReducer: (state, action) =>
      ({
        ...state,
        newRequest: {},
        CarData: null,
        result: {
          action,
          error: false,
        },
      }) as NewRequestReducerModel,
    uploadRequestReducer: (state, action) =>
      ({
        ...state,
        result: {
          action,
          error: false,
        },
      }) as NewRequestReducerModel,
    uploadRequestSuccessReducer: (state, action) =>
      ({
        ...state,
        result: {
          action,
          error: false,
          messageUser: "El parqueadero se guardó correctamente",
        },
      }) as NewRequestReducerModel,
    saveCarDAtaReducer: (state, action) =>
      (console.log("DESDE EL REDUCER", action.payload.payload),
      {
        ...state,
        CarData: { placa: action.payload.payload.placa, tipoCarro: action.payload.payload.tipoCarro, ciudad: action.payload.payload.ciudad },
        result: {
          action,
          error: false,
          messageUser: "Se guardó la información del carro correctamente",
        },
      }) as NewRequestReducerModel,
    uploadRequestErrorReducer: (state, action) =>
      (console.log("ESTE ES EL REDUCER", action.payload)
        , {
        ...state,
        result: {
          action,
          error: true,
          messageUser: action.payload.messageUser,
        },
      }) as NewRequestReducerModel,
  },
});

export const {
  resetResultReducer,
  uploadRequestErrorReducer,
  uploadRequestReducer,
  uploadRequestSuccessReducer,
  saveCarDAtaReducer
} = requestAddSlice.actions;

export default requestAddSlice.reducer;
