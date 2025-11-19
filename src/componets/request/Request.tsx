import { Box, Button, Card, IconButton } from "@mui/material";
import { RequestEdit } from "./requestEdit/RequestEdit";
import { RequestList } from "./requestList/RequestList";
import { ParkingEditForm } from "./requestEdit/requestEditForm/RequestEditForm";

import "./Request.css";
import { RequestAdd } from "./requestAdd/RequestAdd";
import { ParkingAddForm } from "./requestAdd/requestAddForm/RequestAddForm";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store/mapStore";
import { useEffect, useState } from "react";
import { getParkingByCityAction, RequestListAction } from "./requestList/_redux/requestListAction";
import DeleteIcon from "@mui/icons-material/Delete";
import { uploadRequestDeleteAction } from "./requestDelete/_redux/requestDeleteAction";
import { isActionOf } from "../../core/redux/actions";
import {
  uploadRequestDeleteSuccessReducer,
  uploadRequestDeleteErrorReducer,
} from "./requestDelete/_redux/requestDeleteReducer";
import { NotificationManager } from "react-notifications";
import { resetAction, uploadRequestEditAction, userEditParkStatusAction } from "./requestEdit/_redux/requestEditAction";
import { getActualEmail, isUserAdmin } from "../../core/utils/FireBaseTools";
import { ParkingModel } from "../../core/models/ParkingModel";
import { parkStatusEditErrorReducer, parkStatusEditSuccessReducer } from "./requestEdit/_redux/requestEditReducer";
import { useNavigate } from "react-router-dom";
import { getUserStatusSuccessReducer } from "./requestList/_redux/requestListReducer";

export const Request = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const requestList = useSelector(
    (state: RootState) => state.listRequest.result.list
  );
  const ciudad = useSelector(
    (state: RootState) => state.requestNew.CarData?.ciudad
  );
  const carData = useSelector(
    (state: RootState) => state.requestNew.CarData
  );

  const result = useSelector((state: RootState) => state.deletRequest.result);
  const resultOfSelect = useSelector((state: RootState) => state.editRequest.result);
  const resultOfList = useSelector((state: RootState) => state.listRequest.result);
  const parkingUserArray = useSelector((state: RootState) => state.listRequest.userStatus);
  const parkingUser = Array.isArray(parkingUserArray) ? parkingUserArray[0] : undefined;

  const handleDeleteClick = (id: string) => {
    dispatch(uploadRequestDeleteAction(id));
  };
  // const handleUploadClick = (request: ParkingModel) => {
  //   const updatedRequest: ParkingModel = {
  //     ...request,
  //   };
  //   dispatch(uploadRequestEditAction(updatedRequest, request?.id || ''));
  // };

  const handleUploadClick = async (request: ParkingModel) => {
    const email = await getActualEmail();
    dispatch(userEditParkStatusAction(email || '', request?.id || '', carData?.placa || '', carData?.tipoCarro || ''));
  };
  useEffect(() => {
    if (ciudad) {
      dispatch(getParkingByCityAction(ciudad || 'Medellin'))
    }
  }, [ciudad])

  useEffect(() => {
    if (isUserAdmin()) {
      dispatch(RequestListAction());
    }
    else {
      dispatch(getParkingByCityAction(ciudad || 'Medellin'))

    }
  }, [dispatch, ParkingAddForm]);

  useEffect(() => {
    if (isUserAdmin()) {
      dispatch(RequestListAction());
    }
    else {
      dispatch(getParkingByCityAction(ciudad || 'Medellin'))
    }
  }, []);

  useEffect(() => {
    if (isActionOf(result.action, uploadRequestDeleteSuccessReducer)) {
      if (isUserAdmin()) {
        dispatch(RequestListAction());
      }
      else {
        dispatch(getParkingByCityAction(ciudad || 'Medellin'))
      } NotificationManager.success(result.messageUser, "success", 3000);
    }

    if (isActionOf(result.action, uploadRequestDeleteErrorReducer)) {
      NotificationManager.error(result.error, "error", 3000);
    }
  }, [result]);

  useEffect(() => {
    if (isActionOf(resultOfSelect.action, parkStatusEditSuccessReducer)) {
      navigate("/parking-data");
      NotificationManager.success(resultOfSelect.messageUser, "success", 3000);
      dispatch(resetAction())
      navigate("/parking-data");

    }

    if (isActionOf(resultOfSelect.action, parkStatusEditErrorReducer)) {
      NotificationManager.error(resultOfSelect.error, "error", 3000);
    }
  }, [resultOfSelect]);

  useEffect(() => {
    if (isActionOf(resultOfList.action, getUserStatusSuccessReducer)) {
      if (parkingUser) {
        navigate("/parking-data");

      }
    }

  }, [resultOfList]);
  return (
    <>
      <section className="page-contain">
        {requestList && requestList.length > 0 ? (
          requestList.map((parking) => (
            <Box key={parking.id}>
              <Card className="data-card">
                <RequestList request={parking} />
                <Box
                  sx={{
                    justifyContent: "flex-end",
                    display: "flex",
                    position: "relative",
                    top: "70px",
                    left: "30px",
                  }}
                >
                  {isUserAdmin() ? (
                    <>
                      <RequestEdit request={parking} />
                      <IconButton
                        onClick={() => handleDeleteClick(parking.id)}
                        sx={{
                          "&:hover": {
                            color: "rgb(232, 46, 46)",
                          },
                        }}
                        aria-label="delete"
                      >
                        <DeleteIcon />
                      </IconButton>
                    </>
                  ) : (
                    <>
                      <Button onClick={() => handleUploadClick(parking)}>
                        Tomar parqueadero
                      </Button>

                    </>
                  )}
                </Box>
              </Card>
            </Box>
          ))
        ) : (
          <h1>No requests found.</h1>
        )}
      </section>
      {isUserAdmin() &&
        <><ParkingEditForm></ParkingEditForm><ParkingAddForm></ParkingAddForm><RequestAdd></RequestAdd></>
      }

    </>
  );
};
