import {
  Box,
  Button,
  TextField,
} from "@mui/material";
import "./RequestAddForm.css";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../../store/mapStore";
import { closeNewRequest } from "./_redux/addFormReducer";
import { useEffect, useState } from "react";
import { resetAction, uploadRequestAction } from "../_redux/requestAddAction";
import { getParkingByCityAction, RequestListAction } from "../../requestList/_redux/requestListAction";
import { isActionOf } from "../../../../core/redux/actions";
import {
  REQUEST_NEW_REDUCER_NAME,
  uploadRequestErrorReducer,
  uploadRequestSuccessReducer,
} from "../_redux/requestAddReducer";
import { NotificationManager } from "react-notifications";
import { ParkingModel } from "../../../../core/models/ParkingModel";
import { isUserAdmin } from "../../../../core/utils/FireBaseTools";

export const ParkingAddForm = () => {
  const result = useSelector((state: RootState) => state.requestNew.result);
  const dispatch = useDispatch();

  const [parking, setParking] = useState<ParkingModel>({
    nombreParqueadero: "",
    direccionParqueadero: "",
    numeroSeldas: 0,
    ciudadResidencia: "",
    tarifa: 0,
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const ciudad = useSelector(
    (state: RootState) => state.requestNew.CarData?.ciudad
  );
  const validate = (): boolean => {
    const err: { [key: string]: string } = {};
    if (!parking.nombreParqueadero) err.nombreParqueadero = "Nombre obligatorio";
    if (!parking.direccionParqueadero) err.direccionParqueadero = "Dirección obligatoria";
    if (!parking.ciudadResidencia) err.ciudadResidencia = "Ciudad obligatoria";
    if (parking.numeroSeldas <= 0) err.numeroSeldas = "Debe ingresar un valor mayor que 0";
    if (parking.tarifa <= 0) err.tarifa = "La tarifa debe ser mayor a 0";
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleUploadClick = () => {
    if (!validate()) {
      NotificationManager.error("Corrige los errores para continuar", "Error", 3000);
      return;
    }
    dispatch(uploadRequestAction(parking));
  };

  useEffect(() => {
    if (isActionOf(result.action, uploadRequestErrorReducer)) {
      NotificationManager.error(result.messageUser);
      dispatch(resetAction());
    }
  }, [result]);

  useEffect(() => {
    if (isActionOf(result.action, uploadRequestSuccessReducer)) {
      if (isUserAdmin()) {
        dispatch(RequestListAction());
      }
      else {
        dispatch(getParkingByCityAction(ciudad || 'Medellin'))
      } NotificationManager.success(result.messageUser, "success", 3000);
      dispatch(closeNewRequest());
      setParking({
        nombreParqueadero: "",
        direccionParqueadero: "",
        numeroSeldas: 0,
        ciudadResidencia: "",
        tarifa: 0,
      });
      setErrors({});
    }
  }, [dispatch, result]);

  const isNewRequestOpen = useSelector(
    (state: RootState) => state.addformstate.isNewRequestOpen
  );

  const handleCloseClick = () => {
    dispatch(closeNewRequest());
  };

  return (
    <>
      <Box className={`box register-box ${isNewRequestOpen ? "open" : "opent"}`}>
        <a onClick={handleCloseClick} className="close">
          +
        </a>
        <Box className="header">
          <h3>{isNewRequestOpen ? "NUEVO PARQUEADERO" : "NUEVO"}</h3>
        </Box>
        <Box className="content modal-scroll-content">
          <Box className="columns">
            <TextField
              label="Nombre parqueadero"
              value={parking.nombreParqueadero}
              onChange={e =>
                setParking({ ...parking, nombreParqueadero: e.target.value })
              }
              error={!!errors.nombreParqueadero}
              helperText={errors.nombreParqueadero}
              variant="standard"
              fullWidth
              margin="normal"
            />
            <TextField
              label="Dirección parqueadero"
              value={parking.direccionParqueadero}
              onChange={e =>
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
              onChange={e =>
                setParking({ ...parking, numeroSeldas: Number(e.target.value) })
              }
              error={!!errors.numeroSeldas}
              helperText={errors.numeroSeldas}
              variant="standard"
              fullWidth
              margin="normal"
              inputProps={{ min: 1 }}
            />
            <TextField
              label="Ciudad residencia"
              value={parking.ciudadResidencia}
              onChange={e =>
                setParking({ ...parking, ciudadResidencia: e.target.value })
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
              onChange={e =>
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
            <Button onClick={handleUploadClick}>GUARDAR</Button>
          </Box>
        </Box>
      </Box>
    </>
  );
};
