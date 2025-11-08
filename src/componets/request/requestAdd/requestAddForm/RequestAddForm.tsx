import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import "./RequestAddForm.css";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../../store/mapStore";
import { closeNewRequest } from "./_redux/addFormReducer";
import { useEffect, useState } from "react";
import { resetAction, uploadRequestAction } from "../_redux/requestAddAction";
import { RequestListAction } from "../../requestList/_redux/requestListAction";
import { isActionOf } from "../../../../core/redux/actions";
import {
  REQUEST_NEW_REDUCER_NAME,
  uploadRequestErrorReducer,
  uploadRequestSuccessReducer,
} from "../_redux/requestAddReducer";
import { NotificationManager } from "react-notifications";
import { UserExtraModel } from "../../../../core/models/UserExtramodel"; // asegúrate de la ruta

export const RequestAddForm = () => {
  const result = useSelector((state: RootState) => state.requestNew.result);
  const dispatch = useDispatch();

  const [user, setUser] = useState<UserExtraModel>({
    idType: "",
    idNumber: "",
    firstName: "",
    secondName: "",
    firstSurname: "",
    secondSurname: "",
    homeCity: "",
    email: "",
    mobileNumber: "",
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = (): boolean => {
    const err: { [key: string]: string } = {};
    if (!user.idType) err.idType = "Selecciona tipo de documento";
    if (!user.idNumber || !/^[0-9]+$/.test(user.idNumber)) err.idNumber = "Número inválido";
    if (!user.firstName) err.firstName = "Primer nombre obligatorio";
    if (!user.firstSurname) err.firstSurname = "Primer apellido obligatorio";
    if (!user.homeCity) err.homeCity = "Ciudad obligatoria";
    if (!user.email || !/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(user.email)) err.email = "Email inválido";
    if (!user.mobileNumber || !/^[0-9]{7,}$/.test(user.mobileNumber)) err.mobileNumber = "Celular inválido";
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleUploadClick = () => {
    if (!validate()) {
      NotificationManager.error("Corrige los errores para continuar", "Error", 3000);
      return;
    }
    dispatch(uploadRequestAction(user));
  };
  useEffect(() => {
    if (isActionOf(result.action, uploadRequestErrorReducer)) {

      NotificationManager.error(result.messageUser);

      dispatch(resetAction());
    }
  }, [result]);
  useEffect(() => {
    if (isActionOf(result.action, uploadRequestSuccessReducer)) {
      dispatch(RequestListAction());
      NotificationManager.success(result.messageUser, "success", 3000);
      dispatch(closeNewRequest());
      setUser({
        idType: "",
        idNumber: "",
        firstName: "",
        secondName: "",
        firstSurname: "",
        secondSurname: "",
        homeCity: "",
        email: "",
        mobileNumber: "",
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
      <Box
        className={`box register-box ${isNewRequestOpen ? "open" : "opent"}`}
      >
        <a onClick={handleCloseClick} className="close">
          +
        </a>
        <Box className="header">
          <h3>{isNewRequestOpen ? "NUEVO USUARIO EXTRA" : "NUEVO"}</h3>
        </Box>
        <Box className="content modal-scroll-content">
          <Box className="columns">
            <FormControl variant="standard" fullWidth margin="normal">
              <InputLabel>Tipo de documento</InputLabel>
              <Select
                id="idType"
                value={user.idType}
                label="Tipo de documento"
                onChange={(event) =>
                  setUser({ ...user, idType: event.target.value })
                }
                error={!!errors.idType}
              >
                <MenuItem value="44444444-4444-4444-4444-444444444444">Cédula</MenuItem>
                <MenuItem value="33333333-3333-3333-3333-333333333333">Tarjeta Identidad</MenuItem>
                <MenuItem value="22222222-2222-2222-2222-222222222222">Cédula Extranjería</MenuItem>
                <MenuItem value="11111111-1111-1111-1111-111111111111">Pasaporte</MenuItem>
              </Select>
              {errors.idType && <span className="error-field">{errors.idType}</span>}
            </FormControl>
            <TextField
              label="Número de documento"
              value={user.idNumber}
              onChange={(e) => setUser({ ...user, idNumber: e.target.value })}
              error={!!errors.idNumber}
              helperText={errors.idNumber}
              variant="standard"
              fullWidth
              margin="normal"
            />
            <TextField
              label="Primer Nombre"
              value={user.firstName}
              onChange={(e) => setUser({ ...user, firstName: e.target.value })}
              error={!!errors.firstName}
              helperText={errors.firstName}
              variant="standard"
              fullWidth
              margin="normal"
            />
            <TextField
              label="Segundo Nombre"
              value={user.secondName}
              onChange={(e) => setUser({ ...user, secondName: e.target.value })}
              variant="standard"
              fullWidth
              margin="normal"
            />
            <TextField
              label="Primer Apellido"
              value={user.firstSurname}
              onChange={(e) => setUser({ ...user, firstSurname: e.target.value })}
              error={!!errors.firstSurname}
              helperText={errors.firstSurname}
              variant="standard"
              fullWidth
              margin="normal"
            />
            <TextField
              label="Segundo Apellido"
              value={user.secondSurname}
              onChange={(e) => setUser({ ...user, secondSurname: e.target.value })}
              variant="standard"
              fullWidth
              margin="normal"
            />
            {/* <TextField
              label="Ciudad de residencia"
              value={user.homeCity}
              onChange={(e) => setUser({ ...user, homeCity: e.target.value })}
              error={!!errors.homeCity}
              helperText={errors.homeCity}
              variant="standard"
              fullWidth
              margin="normal"
            /> */}
            <FormControl variant="standard" fullWidth margin="normal">
              <InputLabel>Ciudad de residencia</InputLabel>
              <Select
                id="idType"
                value={user.idType}
                label="Ciudad de residencia"
                onChange={(event) =>
                  setUser({ ...user, homeCity: event.target.value })
                }
                error={!!errors.idType}
              >
                <MenuItem value="8f24b734-b8d1-40df-91e9-09dc97a6e1f3">Medellín</MenuItem>
                <MenuItem value="2f24b734-b8d1-40df-91e9-09dc97a6e1f3">Bogotá</MenuItem>
                <MenuItem value="3f24b734-b8d1-40df-91e9-09dc97a6e1f3">Rionegro</MenuItem>
                <MenuItem value="4f24b734-b8d1-40df-91e9-09dc97a6e1f3">Cali</MenuItem>
              </Select>
              {errors.idType && <span className="error-field">{errors.idType}</span>}
            </FormControl>
            <TextField
              label="Correo electrónico"
              value={user.email}
              onChange={(e) => setUser({ ...user, email: e.target.value })}
              error={!!errors.email}
              helperText={errors.email}
              variant="standard"
              fullWidth
              margin="normal"
            />
            <TextField
              label="Celular"
              value={user.mobileNumber}
              onChange={(e) => setUser({ ...user, mobileNumber: e.target.value })}
              error={!!errors.mobileNumber}
              helperText={errors.mobileNumber}
              variant="standard"
              fullWidth
              margin="normal"
            />
          </Box>
          <Box className="input-box">
            <Button onClick={handleUploadClick}>GUARDAR USUARIO</Button>
          </Box>
        </Box>
      </Box>
    </>
  );
};
