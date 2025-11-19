import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { RootState } from "../../store/mapStore";
import { getActualUSerStatusAction, getByIdAction } from "../request/requestList/_redux/requestListAction";
import { getActualEmail } from "../../core/utils/FireBaseTools";
import { ParkingUserNotice } from "./ParkingInfoCard";

export const ProtectedLanding = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const parkingUserArray = useSelector((state: RootState) => state.listRequest.userStatus);
    const parking = useSelector((state: RootState) => state.listRequest.parking);
    const parkingUser = Array.isArray(parkingUserArray) ? parkingUserArray[0] : undefined;

    useEffect(() => {
        if (parkingUser) {
            dispatch(getByIdAction(parkingUser.idParqueadero))
        }
    }, [parkingUser])


    useEffect(() => {
        const fetchEmail = async () => {
            const userEmail = await getActualEmail();
            if (userEmail) {
                dispatch(getActualUSerStatusAction(userEmail));
            }
        };
        fetchEmail();
    }, [dispatch]);

    useEffect(() => {
        if (
            !parkingUser ||
            (Array.isArray(parkingUser) && parkingUser.length === 0)
        ) {
            navigate("/request");
        }

    }, [parkingUser, navigate]);

    if (!parkingUser) return null; // Puede mostrar loader

    return <ParkingUserNotice parkingUser={parkingUser} parking={parking || null} />;
};
