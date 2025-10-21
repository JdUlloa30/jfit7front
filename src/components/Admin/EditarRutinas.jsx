/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState } from "react";
import "../../scss/Componentes/editorDeRutinas.scss";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { GeneralContext } from "../../context/Index";

export default function EditarRutinas({
  usuario,
  ejercicios,
  setModalOpen,
}) {
  const [idRutina, setIdRutina] = useState("");
  const [nombreRutina, setNombreRutina] = useState("");
  const { loadUser, user } = React.useContext(GeneralContext);

  const [dias, setDias] = useState([
    {
      dia: "",
      calorias_a_quemar: "",
      musculo: "",

      ejercicios: [
        {
          ejercicio_id: "",
          repeticiones: "",
          series: "",
        },
      ],
    },
  ]);

  const handleAgregarDia = () => {
    setDias([
      ...dias,
      {
        dia: "",
        calorias_a_quemar: "",
        musculo: "",

        ejercicios: [
          {
            ejercicio_id: "",
            repeticiones: "",
            series: "",
          },
        ],
      },
    ]);
  };
  const handleAgregarEjercicio = (diaIndex) => {
    const newDias = [...dias];
    newDias[diaIndex].ejercicios.push({
      ejercicio_id: "",
      repeticiones: "",
      series: "",
    });
    setDias(newDias);
  };

  const handleActualizarEjercicio = (
    diaIndex,
    ejercicioIndex,
    campo,
    valor
  ) => {
    const newDias = [...dias];
    newDias[diaIndex].ejercicios[ejercicioIndex][campo] = valor;
    setDias(newDias);
  };
  const handleInputChange = (diaIndex, campo, value, ejercicioIdx = null) => {
    setDias((prevDias) => {
      const newDias = [...prevDias];

      if (ejercicioIdx !== null) {
        newDias[diaIndex].ejercicios[ejercicioIdx][campo] = value;
      } else {
        newDias[diaIndex][campo] = value;
      }

      return newDias;
    });
  };

  const updateDias = (dias, diaIndex, path, value) => {
    const newDias = [...dias];
    const keys = path.split(".");
    let current = newDias[diaIndex];

    for (let i = 1; i < keys.length - 1; i++) {
      if (!current[keys[i]]) {
        current[keys[i]] = {};
      }
      current = current[keys[i]];
    }

    current[keys[keys.length - 1]] = value;

    return newDias;
  };

  const editarRutinaUsuario = async () => {
    let data = JSON.stringify({
      nombre: nombreRutina,
      dias: dias,
    });

    let config = {
      method: "patch",
      maxBodyLength: Infinity,
      url: process.env.REACT_APP_BACKEND_URI + "rutina/"+idRutina,
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + user.token,
      },
      data: data,
    };

    toast.promise(axios.request(config), {
      loading: "Guardando Cambios de la Rutina...",
      success: () => {
        setModalOpen(false);
        return "Rutina Actualizada con Éxito";
      },
      error: (err) => {
        return `${err.response.data.msg}`;
      },
    });
  };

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
          setIdRutina(response.data.rutinas[0]._id);
          setDias(response.data.rutinas[0].dias);
          //toast.success("Rutina cargada con exito");
        }
        else{
          setModalOpen(false);
          toast.error("Aún no se ha asignado una rutina");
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
    loadUser();
    cargarRutina();
  }, []);

  return (
    <>
      <div id="editor-rutinas--container">
        <Toaster />
        <div className="input-nombre--container">
          <h4>{`Nombre:`}</h4>
          <input
            type="text"
            placeholder="Nombre de la Rutina"
            value={nombreRutina}
            onChange={(e) => setNombreRutina(e.target.value)}
          />
        </div>
        {dias.map((dia, diaIndex) => (
          <div key={diaIndex} className="dia-container">
            <div className="dia-header--container">
              <h3>{`Día ${diaIndex + 1}`}</h3>
              <input
                type="text"
                placeholder="Días para esta Rutina, Ejemplo: Lunes Martes .."
                value={dia.dia}
                onChange={(e) =>
                  setDias(updateDias(dias, diaIndex, "dia", e.target.value))
                }
              />
            </div>
            <div className="resumen_rutina-container">
              <div className="resumen_rutina-header--container">
                <h4>{`Grupo Muscular`}</h4>
                <input
                  type="text"
                  placeholder="Grupo Muscular a Entrenar"
                  value={dia.musculo}
                  onChange={(e) =>
                    handleInputChange(diaIndex, "musculo", e.target.value)
                  }
                />
                <h4>{`Calorías a Quemar`}</h4>
                <input
                  type="number"
                  placeholder="Número de Calorías a Quemar"
                  value={dia.calorias_a_quemar}
                  onChange={(e) =>
                    handleInputChange(
                      diaIndex,
                      "calorias_a_quemar",
                      e.target.value
                    )
                  }
                />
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
                          <select
                            onChange={(e) =>
                              handleActualizarEjercicio(
                                diaIndex,
                                ejercicioIndex,
                                "ejercicio_id",
                                e.target.value
                              )
                            }
                            value={ejercicio.ejercicio_id}
                            className="select-ejercicio"
                          >
                            <option value="" disabled>
                              Seleccionar Ejercicio
                            </option>
                            {ejercicios.ejercicios &&
                              ejercicios.ejercicios.map((e) => (
                                <option key={e._id} value={e._id}>
                                  {e.nombre}
                                </option>
                              ))}
                          </select>
                          <input
                            type="number"
                            placeholder="Series"
                            value={ejercicio.series}
                            onChange={(e) =>
                              handleActualizarEjercicio(
                                diaIndex,
                                ejercicioIndex,
                                "series",
                                e.target.value
                              )
                            }
                            className="input-series"
                          />
                          <input
                            type="number"
                            placeholder="Repeticiones"
                            value={ejercicio.repeticiones}
                            onChange={(e) =>
                              handleActualizarEjercicio(
                                diaIndex,
                                ejercicioIndex,
                                "repeticiones",
                                e.target.value
                              )
                            }
                            className="input-repeticiones"
                          />
                        </div>
                        {ejercicioIndex !== dia.ejercicios.length - 1 && <hr />}
                      </React.Fragment>
                    ))}
                  </div>
                  <button
                    onClick={() => handleAgregarEjercicio(diaIndex)}
                    className="btn-agregar-ejercicio"
                  >
                    Agregar Ejercicio
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
        <button onClick={handleAgregarDia}>Agregar Día</button>
      </div>
      <button className="btn-guardar-rutina" onClick={editarRutinaUsuario}>
        Guardar Cambios Rutina
      </button>
    </>
  );
}
