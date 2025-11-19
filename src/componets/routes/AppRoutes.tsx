import { Route, Routes } from "react-router-dom";
import LoginRegister from "../Auth/LoginRegister";
import { LogIn } from "../Auth/login/Login";
import { Request } from "../request/Request";
import ResponsiveAppBar from "../nav_var/navbar";
import { ModalVehiculo } from "../entry_view/EntryInfo.tsx/EntryInfoModal";
import { useState, useEffect } from "react";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { isUserAdmin } from "../../core/utils/FireBaseTools";
import { useSelector } from "react-redux";
import { RootState } from "../../store/mapStore";
import { ProtectedLanding } from "../entry_view/Entry_view";
import { useAuth } from "../../core/hooks/useAuth";

export const AppRoutes = () => {
  const [open, setOpen] = useState<boolean>(false);
  const { user } = useAuth();

  const carData = useSelector((state: RootState) => state.requestNew.CarData);
  const [userChecked, setUserChecked] = useState(false);
  const isCarDataEmpty = carData == null || Object.keys(carData).length === 0;


  useEffect(() => {
    console.log("ESTE ES EL CURRENT", user);
    console.log("ESTE ES EL CARDATA:", carData);
    console.log("EL isUserAdmin", isUserAdmin());
    console.log("DATACARD EMPTY BLEAN", isCarDataEmpty);

    if (user && isCarDataEmpty && !isUserAdmin()) {
      setOpen(true);
    } else {
      setOpen(false);
    }
  }, [isCarDataEmpty, userChecked, user, carData]);


  return (
    <>
      <ResponsiveAppBar />
      <Routes>
        <Route path="/" element={<LoginRegister />} />
        <Route path="/login" element={<LogIn />} />
        <Route path="/parking-data" element={<ProtectedLanding />} />
        <Route path="/request" element={<Request />} />
      </Routes>
      {open && <ModalVehiculo open={open} onClose={() => setOpen(false)} />}
    </>
  );
};
