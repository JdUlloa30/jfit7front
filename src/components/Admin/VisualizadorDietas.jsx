/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState } from "react";
import "../../scss/Componentes/visualizadorDeDietas.scss";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { GeneralContext } from "../../context/Index";

export default function VisualizadorDietas({
  usuario,
}) {
  const [dias, setDias] = useState([]);
  const { loadUser, user } = React.useContext(GeneralContext);
  
  const cargarDieta = () => {
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: process.env.REACT_APP_BACKEND_URI + "dieta/usuario/"+usuario._id,
      headers: {
        Authorization: `Bearer ${user.token}`,
      },
    };
    toast.promise(
      axios.request(config).then((response) => {
        if(response.data.dietas.length>0){
            setDias(response.data.dietas[0].dias);
        }
      }),
      {
        loading: "Cargando Dieta...",
        success: "Dieta Cargada con exito",
        error: (err) => {
          return `${err.response.data.msg}`;
        },
      }
    );
  };
  // Aquí puedes enviar `dias` al backend cuando estés listo
  React.useEffect(() => {
    cargarDieta();
  }, []);
  return (
    <div id="visualizador-dietas--container">
      <Toaster></Toaster>
      {dias.map((dia, diaIndex) => (
        <div key={diaIndex} className="dia-container">
          <div className="dia-header--container">
            <h3>{`Día ${diaIndex + 1}`}</h3>
            <text>{dia.nombre_dia}</text>
          </div>
          {dia.comidas.map((comida, comidaIndex) => (
            <div key={comidaIndex} className="comida-container">
              <div className="comidas-header--container">
                <h4>{`Comida ${comidaIndex + 1}`}</h4>
                <text>{comida.nombre}</text>
              </div>
              <div className="opciones--container">
                {comida.opciones.map((opcion, opcionIndex) => (
                  <div key={opcionIndex} className="opcion--container">
                    <div className="header--container">
                      <h5>{`Opción ${opcionIndex + 1}`}</h5>
                      <text>{opcion.nombre}</text>
                    </div>
                    <div className="alimentos--container">
                      {opcion.alimentos_opcion.map(
                        (alimento, alimentoIndex) => (
                          <React.Fragment key={alimentoIndex}>
                            <div
                              key={alimentoIndex}
                              className="alimento-container"
                            >
                              <text>{alimento.alimento}</text>
                              <text>{alimento.cantidad}</text>
                              <text>{alimento.unidad}</text>
                            </div>
                            {alimentoIndex !==
                              opcion.alimentos_opcion.length - 1 && <hr />}
                          </React.Fragment>
                        )
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
