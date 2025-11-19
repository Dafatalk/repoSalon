// 1. TEMPLATE IN MAYUS
// 2. Template Cramercase
// 3. template in minus

export enum RequestListActionType {
  REQUEST_LIST_ACTION = "requestListReducer/findAction",
  GET_USER_STATUS_ACTION = "requestListReducer/getUserStatusAction",
  RESET_ACTION = "requestListReducer/resetAction",
}

const requestListActions = {
  RequestListAction: () => ({
    type: RequestListActionType.REQUEST_LIST_ACTION,
    payload: {},
  }),
  getActualUSerStatusAction: () => ({
    type: RequestListActionType.GET_USER_STATUS_ACTION,
    payload: {},
  }),
  resetAction: () => ({
    type: RequestListActionType.RESET_ACTION,
    payload: null,
  }),
};

export const { RequestListAction, resetAction, getActualUSerStatusAction } = requestListActions;
