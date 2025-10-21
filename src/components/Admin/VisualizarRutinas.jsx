/* eslint-disable react-hooks/exhaustive-deps */
import React, {useState } from "react";
import "../../scss/Componentes/visualizadorDeRutinas.scss";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { GeneralContext } from "../../context/Index";

export default function VisualizarRutinas({ usuario}) {
  const [nombreRutina, setNombreRutina] = useState("");
  const [dias, setDias] = useState([]);
  const { user } = React.useContext(GeneralContext);
  const cargarRutina = () => {
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: process.env.REACT_APP_BACKEND_URI + "rutina/usuario/"+usuario._id,
      headers: {
        Authorization: `Bearer ${user.token}`,
      },
    };
    toast.promise(
      axios.request(config).then((response) => {
        if(response.data.rutinas.length>0){
          setNombreRutina(response.data.rutinas[0].nombre);
          setDias(response.data.rutinas[0].dias);
        }
        
      }),
      {
        loading: "Cargando Rutina...",
        success: "Rutina cargada con exito",
        error: (err) => {
          return `${err.response.data.msg}`;
        },
      }
    );
  };

  // Aquí puedes enviar `dias` al backend cuando estés listo
  React.useEffect(() => {
    cargarRutina();
  }, []);
  return (
    <div id="visualizar-rutinas--container">
      <Toaster></Toaster>
      <div className="text-nombre--container">
        <h4>{`Nombre:`}</h4>
        <text>{nombreRutina}</text>
      </div>
      {dias.map((dia, diaIndex) => (
          <div key={diaIndex} className="dia-container">
            <div className="dia-header--container">
              <h3>{`Día ${diaIndex + 1}`}</h3>
              <text>{dia.dia}</text>
            </div>
            <div className="resumen_rutina-container">
              <div className="resumen_rutina-header--container">
                <h4>{`Grupo Muscular`}</h4>
                <text>{dia.musculo}</text>
                <h4>{`Calorías a Quemar`}</h4>
                <text>{dia.calorias_a_quemar}</text>
              </div>
              <div className="grupo_ejercicios--container">
                <div className="grupo--container">
                  <div className="header--container">
                    <h5>{`Ejercicios`}</h5>
                  </div>
                  <div className="ejercicios--container">
                    {dia.ejercicios.map((ejercicio, ejercicioIndex) => (
                      <React.Fragment>
                        <div
                          key={ejercicioIndex}
                          className="ejercicio-container"
                        >
                          <text>
                            {
                              ejercicio.nombre
                            }
                          </text>
                          <text>{ejercicio.series} Series</text>
                          <text>{ejercicio.repeticiones} Repeticiones</text>
                        </div>
                        {ejercicioIndex !== dia.ejercicios.length - 1 && <hr />}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))
      }
    </div>
  );
}
