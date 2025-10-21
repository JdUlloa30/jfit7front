/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { GeneralContext } from "../../context/Index";
import "../../scss/Componentes/editorDeDietas.scss";

export default function EditarDietas({ usuario, alimentos, setModalOpen }) {
  const { loadUser, user } = React.useContext(GeneralContext);
  const [idDieta, setIdDieta] = useState("");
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
      alimento: "",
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
      const alimentosList = alimentos.alimentos || [];

      if (campo === "alimento_id") {
        const selectedAlimento = alimentosList.find(
          (alimento) => alimento._id === valor
        );

        if (selectedAlimento) {
          newDias[diaIndex].comidas[comidaIndex].opciones[
            opcionIndex
          ].alimentos_opcion[alimentoIndex].alimento_id = valor;
          newDias[diaIndex].comidas[comidaIndex].opciones[
            opcionIndex
          ].alimentos_opcion[alimentoIndex].alimento = selectedAlimento.nombre;
        }
      } else {
        newDias[diaIndex].comidas[comidaIndex].opciones[
          opcionIndex
        ].alimentos_opcion[alimentoIndex][campo] = valor;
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

  const editarDietaUsuario = async () => {
    let data = JSON.stringify({
      dias: dias,
    });

    let config = {
      method: "patch",
      maxBodyLength: Infinity,
      url: process.env.REACT_APP_BACKEND_URI + "dieta/" + idDieta,
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + user.token,
      },
      data: data,
    };

    toast.promise(axios.request(config), {
      loading: "Guardando Cambios de la Dieta...",
      success: () => {
        setModalOpen(false);
        return "Dieta Actualizada con Éxito";
      },
      error: (err) => {
        return `${err.response.data.msg}`;
      },
    });
  };

  const cargarDieta = () => {
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: process.env.REACT_APP_BACKEND_URI + "dieta/usuario/" + usuario._id,
      headers: {
        Authorization: `Bearer ${user.token}`,
      },
    };
    toast.promise(
      axios.request(config).then((response) => {
        if (response.data.dietas.length > 0) {
          setIdDieta(response.data.dietas[0]._id);
          setDias(response.data.dietas[0].dias);
        } else {
          setModalOpen(false);
          toast.error("Aún no se ha asignado una dieta");
        }
      }),
      {
        loading: "Cargando Dieta...",
        success: "Dieta cargada con éxito",
        error: (err) => {
          return `${err.response.data.msg}`;
        },
      }
    );
  };

  React.useEffect(() => {
    loadUser();
    cargarDieta();
  }, []);

  return (
    <div id="editor-dietas--container">
      <Toaster />
      {dias.map((dia, diaIndex) => (
        <div key={diaIndex} className="dia-container">
          <div className="dia-header--container">
            <h3>{`Día ${diaIndex + 1}`}</h3>
            <input
              type="text"
              placeholder="Días de esta Alimentación, Ejemplo: Lunes Martes"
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
                          <div className="alimento-container">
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
                              value={alimento.alimento_id || ""}
                              className="select-alimento"
                            >
                              <option value="" disabled>
                                Seleccionar Alimento
                              </option>
                              {alimentos.alimentos &&
                                alimentos.alimentos.map((alimentoOption) => (
                                  <option
                                    key={alimentoOption._id}
                                    value={alimentoOption._id}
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
                  <h4>Agregar Opción</h4>
                </div>
              </div>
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
      <button className="btn-guardar-dieta" onClick={editarDietaUsuario}>
        Guardar Cambios Dieta
      </button>
    </div>
  );
}
