import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { RootState } from "../../store/mapStore";
import { getActualUSerStatusAction } from "../request/requestList/_redux/requestListAction";
import { getActualEmail } from "../../core/utils/FireBaseTools";
import { ParkingUserNotice } from "./ParkingInfoCard";

export const ProtectedLanding = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const parkingUser = useSelector((state: RootState) => state.listRequest.userStatus);
    const userEmail = getActualEmail()
    useEffect(() => {
        dispatch(getActualUSerStatusAction());

    }, [userEmail, dispatch]);

    useEffect(() => {
        if (parkingUser === null) {
            navigate("/request");
        }
    }, [parkingUser, navigate]);

    if (!parkingUser) return null; // Puede mostrar loader

    return <ParkingUserNotice parkingUser={parkingUser} />;
};
