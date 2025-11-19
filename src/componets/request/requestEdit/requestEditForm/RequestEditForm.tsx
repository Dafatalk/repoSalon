import {
  Box,
  Button,
  TextField,
} from "@mui/material";
import "./RequestEditForm.css";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../../store/mapStore";
import { useEffect, useState } from "react";
import { closeEditForm } from "./_redux/EditFormReducer";
import { uploadRequestEditAction } from "../_redux/requestEditAction";
import { getParkingByCityAction, RequestListAction } from "../../requestList/_redux/requestListAction";
import { NotificationManager } from "react-notifications";
import { isActionOf } from "../../../../core/redux/actions";
import {
  uploadRequestEditErrorReducer,
  uploadRequestEditSuccessReducer,
} from "../_redux/requestEditReducer";
import { ParkingModel } from "../../../../core/models/ParkingModel";
import { isUserAdmin } from "../../../../core/utils/FireBaseTools";

export const ParkingEditForm = () => {
  const result = useSelector((state: RootState) => state.editRequest.result);
  const dispatch = useDispatch();

  const requestData = useSelector(
    (state: RootState) => state.editFormState.requestData
  );
  useEffect(() => {
    if (requestData) {
      setParking((prev) => ({ ...prev, ...(requestData as Partial<ParkingModel>) }));
    }
  }, [requestData]);

  const [parking, setParking] = useState<ParkingModel>({
    id: '',
    nombreParqueadero: "",
    direccionParqueadero: "",
    numeroSeldas: 0,
    ciudadResidencia: "",
    tarifa: 0,
  });
  const ciudad = useSelector(
    (state: RootState) => state.requestNew.CarData?.ciudad
  );
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = (): boolean => {
    const err: { [key: string]: string } = {};
    if (!parking.nombreParqueadero) err.nombreParqueadero = "Nombre obligatorio";
    if (!parking.direccionParqueadero) err.direccionParqueadero = "Dirección obligatoria";
    if (parking.numeroSeldas <= 0) err.numeroSeldas = "Debe ingresar un valor mayor que 0";
    if (!parking.ciudadResidencia) err.ciudadResidencia = "Ciudad obligatoria";
    if (parking.tarifa <= 0) err.tarifa = "Tarifa obligatoria";
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleUploadClick = () => {
    if (!validate()) {
      NotificationManager.error("Corrige los errores para continuar", "Error", 3000);
      return;
    }
    dispatch(uploadRequestEditAction(parking, parking.id || ""));
    if (isUserAdmin()) {
      dispatch(RequestListAction());
    }
    else {
      dispatch(getParkingByCityAction(ciudad || 'Medellin'))
    }
  };

  const isEditFormOpen = useSelector(
    (state: RootState) => state.editFormState.isEditFormOpen
  );

  const handleCloseClick = () => {
    dispatch(closeEditForm());
  };

  useEffect(() => {
    if (isActionOf(result.action, uploadRequestEditSuccessReducer)) {
      if (isUserAdmin()) {
        dispatch(RequestListAction());
      }
      else {
        dispatch(getParkingByCityAction(ciudad || 'Medellin'))
      } NotificationManager.success(result.messageUser, "success", 3000);
      dispatch(closeEditForm());
    }
    if (isActionOf(result.action, uploadRequestEditErrorReducer)) {
      NotificationManager.error(result.messageUser, "error", 3000);
    }
  }, [dispatch, result]);

  return (
    <>
      <Box className={`box register-box ${isEditFormOpen ? "open" : "opent"}`}>
        <a onClick={handleCloseClick} className="close">
          +
        </a>
        <Box className="header">
          <h3>{isEditFormOpen ? "EDITAR PARQUEADERO" : "EDITAR"}</h3>
        </Box>
        <Box className="content modal-scroll-content">
          <Box className="columns">
            <TextField
              label="Nombre del parqueadero"
              value={parking.nombreParqueadero}
              onChange={(e) =>
                setParking({ ...parking, nombreParqueadero: e.target.value })
              }
              error={!!errors.nombreParqueadero}
              helperText={errors.nombreParqueadero}
              variant="standard"
              fullWidth
              margin="normal"
            />
            <TextField
              label="Dirección del parqueadero"
              value={parking.direccionParqueadero}
              onChange={(e) =>
                setParking({ ...parking, direccionParqueadero: e.target.value })
              }
              error={!!errors.direccionParqueadero}
              helperText={errors.direccionParqueadero}
              variant="standard"
              fullWidth
              margin="normal"
            />
            <TextField
              label="Número de celdas"
              type="number"
              value={parking.numeroSeldas}
              onChange={(e) =>
                setParking({
                  ...parking,
                  numeroSeldas: Number(e.target.value),
                })
              }
              error={!!errors.numeroSeldas}
              helperText={errors.numeroSeldas}
              variant="standard"
              fullWidth
              margin="normal"
              inputProps={{ min: 1 }}
            />
            <TextField
              label="Ciudad de residencia"
              value={parking.ciudadResidencia}
              onChange={(e) =>
                setParking({
                  ...parking,
                  ciudadResidencia: e.target.value,
                })
              }
              error={!!errors.ciudadResidencia}
              helperText={errors.ciudadResidencia}
              variant="standard"
              fullWidth
              margin="normal"
            />
            <TextField
              label="Tarifa"
              type="number"
              value={parking.tarifa}
              onChange={(e) =>
                setParking({ ...parking, tarifa: Number(e.target.value) })
              }
              error={!!errors.tarifa}
              helperText={errors.tarifa}
              variant="standard"
              fullWidth
              margin="normal"
              inputProps={{ min: 0 }}
            />
          </Box>
          <Box className="input-box">
            <Button onClick={handleUploadClick}>GUARDAR CAMBIOS</Button>
          </Box>
        </Box>
      </Box>
    </>
  );
};
