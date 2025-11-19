import "../Request.css";
import { ParkingModel } from "../../../core/models/ParkingModel";

interface RequestDataProps {
  request: ParkingModel;
}

export const RequestList = ({ request }: RequestDataProps) => {
  return (
    <>
      {request ? (
        <div key={request.id} className="user-card">
          <h3>
            {request.nombreParqueadero}
          </h3>
          <p>
            <strong>Dirección:</strong>{" "}
            {request.direccionParqueadero}
            <br />
            <strong>Ciudad:</strong> {request.ciudadResidencia}
            <br />
            <strong>Precio por Hora:</strong>{" "}
            {request.tarifa}
          </p>
        </div>
      ) : (
        <h1>No hay datos de Parkeaderos.</h1>
      )}
    </>
  );
};
