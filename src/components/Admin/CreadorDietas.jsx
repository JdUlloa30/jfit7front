/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { GeneralContext } from "../../context/Index";
import "../../scss/Componentes/creadorDeDietas.scss";

export default function CreadorDietas({ usuario, alimentos, cargarAlimentos }) {
  const { loadUser, user } = React.useContext(GeneralContext);
  const [dias, setDias] = useState([
    {
      nombre_dia: "",
      comidas: [
        {
          nombre: "",
          opciones: [
            {
              nombre: "",
              alimentos_opcion: [],
            },
          ],
        },
      ],
    },
  ]);
  const handleAgregarDia = () => {
    setDias([
      ...dias,
      {
        nombre_dia: "",
        comidas: [
          {
            nombre: "",
            opciones: [
              {
                nombre: "",
                alimentos_opcion: [],
              },
            ],
          },
        ],
      },
    ]);
  };
  const handleAgregarComida = (diaIndex) => {
    const newDias = [...dias];
    newDias[diaIndex].comidas.push({
      nombre: "",
      opciones: [{ nombre: "", alimentos_opcion: [] }],
    });
    setDias(newDias);
  };
  const handleAgregarOpcion = (diaIndex, comidaIndex) => {
    const newDias = [...dias];
    newDias[diaIndex].comidas[comidaIndex].opciones.push({
      nombre: "",
      alimentos_opcion: [],
    });
    setDias(newDias);
  };
  const handleAgregarAlimento = (diaIndex, comidaIndex, opcionIndex) => {
    const newDias = [...dias];
    newDias[diaIndex].comidas[comidaIndex].opciones[
      opcionIndex
    ].alimentos_opcion.push({
      alimento_id: "",
      alimento:"",
      cantidad: "",
      unidad: "",
    });
    setDias(newDias);
  };
  const handleActualizarAlimento = (
    diaIndex,
    comidaIndex,
    opcionIndex,
    alimentoIndex,
    campo,
    valor
  ) => {
    setDias((prevDias) => {
      const newDias = [...prevDias];
      const alimentosList = alimentos.alimentos || []; // Lista de alimentos disponibles
  
      if (campo === "alimento_id") {
        // Encontrar el alimento correspondiente para obtener su nombre
        const selectedAlimento = alimentosList.find(
          (alimento) => alimento._id === valor
        );
  
        if (selectedAlimento) {
          newDias[diaIndex].comidas[comidaIndex].opciones[opcionIndex].alimentos_opcion[
            alimentoIndex
          ].alimento_id = valor;
          newDias[diaIndex].comidas[comidaIndex].opciones[opcionIndex].alimentos_opcion[
            alimentoIndex
          ].alimento = selectedAlimento.nombre; // Almacena también el nombre del alimento
        }
      } else {
        // Actualizar otros campos como cantidad o unidad
        newDias[diaIndex].comidas[comidaIndex].opciones[opcionIndex].alimentos_opcion[
          alimentoIndex
        ][campo] = valor;
      }
  
      return newDias;
    });
  };  
  
  const handleInputChange = (
    diaIndex,
    comidaIndex,
    campo,
    value,
    opcionIndex = null
  ) => {
    setDias((prevDias) => {
      const newDias = [...prevDias];

      if (opcionIndex !== null) {
        newDias[diaIndex].comidas[comidaIndex].opciones[opcionIndex][campo] = value;
      } else {
        newDias[diaIndex].comidas[comidaIndex][campo] = value;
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

  const agregarDietaUsuario = async () => {
    let data = JSON.stringify({
      id_usuario: usuario._id,
      dias: dias,
    });

    console.log(JSON.stringify(data));

    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: process.env.REACT_APP_BACKEND_URI + "dieta",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + user.token,
      },
      data: data,
    };

    toast.promise(axios.request(config), {
      loading: "Guardando Dieta...",
      success: "Dieta Guardada",
      error: (err) => {
        return `${err.response.data.msg}`;
      },
    });
  };

  React.useEffect(() => {
    loadUser();
    cargarAlimentos();
  }, []);
  return (
    <div id="creador-dietas--container">
      <Toaster />
      {dias.map((dia, diaIndex) => (
        <div key={diaIndex} className="dia-container">
          <div className="dia-header--container">
            <h3>{`Día ${diaIndex + 1}`}</h3>
            <input
              type="text"
              placeholder="Días de esta Alimentacion, Ejemplo: Lunes Martes"
              value={dia.nombre_dia}
              onChange={(e) =>
                setDias(updateDias(dias, diaIndex, "nombre_dia", e.target.value))
              }
            />
          </div>
          {dia.comidas.map((comida, comidaIndex) => (
            <div key={comidaIndex} className="comida-container">
              <div className="comidas-header--container">
                <h4>{`Comida ${comidaIndex + 1}`}</h4>
                <input
                  type="text"
                  placeholder="Nombre de la Comida"
                  value={comida.nombre}
                  onChange={(e) =>
                    handleInputChange(
                      diaIndex,
                      comidaIndex,
                      "nombre",
                      e.target.value
                    )
                  }
                />
              </div>
              <div className="opciones--container">
                {comida.opciones.map((opcion, opcionIndex) => (
                  <div key={opcionIndex} className="opcion--container">
                    <div className="header--container">
                      <h5>{`Opción ${opcionIndex + 1}`}</h5>
                      <input
                        type="text"
                        placeholder="Nombre de la Opción"
                        value={opcion.nombre}
                        onChange={(e) =>
                          handleInputChange(
                            diaIndex,
                            comidaIndex,
                            "nombre",
                            e.target.value,
                            opcionIndex
                          )
                        }
                      />
                    </div>
                    <div className="alimentos--container">
                      {opcion.alimentos_opcion.map((alimento, alimentoIndex) => (
                        <React.Fragment key={alimentoIndex}>
                          <div key={alimentoIndex} className="alimento-container">
                            <select
                              onChange={(e) =>
                                handleActualizarAlimento(
                                  diaIndex,
                                  comidaIndex,
                                  opcionIndex,
                                  alimentoIndex,
                                  "alimento_id",
                                  e.target.value
                                )
                              }
                              value={alimento.alimento_id || ""} // Enlaza correctamente el valor del estado
                              className="select-alimento"
                            >
                              <option value="" disabled>
                                Seleccionar Alimento
                              </option>
                              {alimentos.alimentos &&
                                alimentos.alimentos.map((alimentoOption) => (
                                  <option
                                    key={alimentoOption._id}
                                    value={alimentoOption._id} // Solo utiliza el ID del alimento como valor
                                  >
                                    {alimentoOption.nombre}
                                  </option>
                                ))}
                            </select>

                            <input
                              type="text"
                              placeholder="Cantidad"
                              value={alimento.cantidad}
                              onChange={(e) =>
                                handleActualizarAlimento(
                                  diaIndex,
                                  comidaIndex,
                                  opcionIndex,
                                  alimentoIndex,
                                  "cantidad",
                                  e.target.value
                                )
                              }
                              className="input-cantidad"
                            />
                            <input
                              type="text"
                              placeholder="Unidad"
                              value={alimento.unidad}
                              onChange={(e) =>
                                handleActualizarAlimento(
                                  diaIndex,
                                  comidaIndex,
                                  opcionIndex,
                                  alimentoIndex,
                                  "unidad",
                                  e.target.value
                                )
                              }
                              className="input-unidad"
                            />
                          </div>
                          {alimentoIndex !== opcion.alimentos_opcion.length - 1 && (
                            <hr />
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                    <button
                      onClick={() =>
                        handleAgregarAlimento(diaIndex, comidaIndex, opcionIndex)
                      }
                      className="btn-agregar-alimento"
                    >
                      Agregar Alimento
                    </button>
                  </div>
                ))}
                <div
                  className="opcion--container"
                  onClick={() => handleAgregarOpcion(diaIndex, comidaIndex)}
                >
                  <i className="bi bi-plus-circle"></i>
                  <h4>Agregar Opcion</h4>
                </div>
              </div>
              {/* <button
                onClick={() => handleAgregarOpcion(diaIndex, comidaIndex)}
                className="btn-agregar-opcion"
              >
                Agregar Opción
              </button> */}
              <button
                onClick={() => handleAgregarComida(diaIndex)}
                className="btn-agregar-comida"
              >
                Agregar Comida
              </button>
            </div>
          ))}
        </div>
      ))}
      <button onClick={handleAgregarDia}>Agregar Día</button>
      <button className="btn-guardar-dieta" onClick={agregarDietaUsuario}>
        Guardar Dieta
      </button>
    </div>
  );
}
