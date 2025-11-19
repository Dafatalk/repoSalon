// 1. TEMPLATE IN MAYUS
// 2. Template Cramercase
// 3. template in minus

export enum RequestListActionType {
  REQUEST_LIST_ACTION = "requestListReducer/findAction",
  PARKING_BY_CITY_ACTION = "requestListReducer/findByCityAction",
  PARKING_BY_ID_ACTION = "requestListReducer/findByIdAction",
  GET_USER_STATUS_ACTION = "requestListReducer/getUserStatusAction",
  RESET_ACTION = "requestListReducer/resetAction",
}

const requestListActions = {
  RequestListAction: () => ({
    type: RequestListActionType.REQUEST_LIST_ACTION,
    payload: {},
  }),
  getParkingByCityAction: (city: string) => ({
    type: RequestListActionType.PARKING_BY_CITY_ACTION,
    payload: { city },
  }),
  getByIdAction: (id: string) => ({
    type: RequestListActionType.PARKING_BY_ID_ACTION,
    payload: { id },
  }),
  getActualUSerStatusAction: (mail: string) => ({
    type: RequestListActionType.GET_USER_STATUS_ACTION,
    payload: { mail },
  }),
  resetAction: () => ({
    type: RequestListActionType.RESET_ACTION,
    payload: null,
  }),
};

export const { RequestListAction, resetAction, getActualUSerStatusAction, getParkingByCityAction, getByIdAction } = requestListActions;
