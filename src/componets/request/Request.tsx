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
import { RequestListAction } from "./requestList/_redux/requestListAction";
import DeleteIcon from "@mui/icons-material/Delete";
import { uploadRequestDeleteAction } from "./requestDelete/_redux/requestDeleteAction";
import { isActionOf } from "../../core/redux/actions";
import {
  uploadRequestDeleteSuccessReducer,
  uploadRequestDeleteErrorReducer,
} from "./requestDelete/_redux/requestDeleteReducer";
import { NotificationManager } from "react-notifications";
import { uploadRequestEditAction } from "./requestEdit/_redux/requestEditAction";
import { isUserAdmin } from "../../core/utils/FireBaseTools";
import { ParkingModel } from "../../core/models/ParkingModel";

export const Request = () => {
  const dispatch = useDispatch();

  const requestList = useSelector(
    (state: RootState) => state.listRequest.result.list
  );
  const result = useSelector((state: RootState) => state.deletRequest.result);
  const handleDeleteClick = (id: string) => {
    dispatch(uploadRequestDeleteAction(id));
  };
  const handleUploadClick = (request: ParkingModel) => {
    const updatedRequest: ParkingModel = {
      ...request,
    };
    dispatch(uploadRequestEditAction(updatedRequest, request?.id || ''));
  };

  useEffect(() => {

    dispatch(RequestListAction());
  }, [dispatch, ParkingAddForm]);

  useEffect(() => {
    dispatch(RequestListAction());
  }, []);

  useEffect(() => {
    if (isActionOf(result.action, uploadRequestDeleteSuccessReducer)) {
      dispatch(RequestListAction());
      NotificationManager.success(result.messageUser, "success", 3000);
    }

    if (isActionOf(result.action, uploadRequestDeleteErrorReducer)) {
      NotificationManager.error(result.error, "error", 3000);
    }
  }, [result]);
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
                      {parking.translator == null ? (
                        <Button onClick={() => handleUploadClick(parking)}>
                          Tomar parqueadero
                        </Button>
                      ) : (
                        <h4>the job was taken by {parking.translator}</h4>
                      )}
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
