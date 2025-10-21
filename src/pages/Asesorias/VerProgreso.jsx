/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { GeneralContext } from "../../context/Index";
import toast, { Toaster } from "react-hot-toast";
import Chart from "chart.js/auto";
import { Line, Bar } from "react-chartjs-2";
import MobileAsesoradosMenu from "../../components/Menus/MobileAsesoradosMenu";
import DatosVerProgreso from "../../assets/jsons/pesosProgreso.json";
import "../../scss/Asesorias/verProgreso.scss";

export default function VerProgreso() {
  const navigate = useNavigate();
  const { loadUser, user } = React.useContext(GeneralContext);
  const [width, setWidth] = React.useState(window.innerWidth);
  const [datoActual, setDatoActual] = React.useState("1");
  const [ejercicioActual, setEjercicioActual] = React.useState(
    "6581992106103347f2af895e"
  );
  const [datosGym, setDatosGym] = React.useState({
    ejercicios: [
      {
        _id: "6581992106103347f2af895e",
        nombreEjercicio: "Bench Press",
        historia_pesos: [
          {
            id: "1",
            peso: "100",
            repeticiones: "10",
            fecha: "2020-01-01",
          },
        ],
      },
    ],
  });
  const [grafica, setGrafica] = React.useState("1");
  const [datosPesoCorporal, setDatosPesoCorporal] = React.useState({});
  const cargarDatos = () => {
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: process.env.REACT_APP_BACKEND_URI + "progreso",
      headers: {
        Authorization: `Bearer ${user.token}`,
      },
    };
    toast.promise(
      axios.request(config).then((response) => {
        if (response.data.peso.ejercicios[0]) {
          setEjercicioActual(response.data.peso.ejercicios[0]._id);
        }
        setDatosGym(response.data.peso);
        setDatosPesoCorporal(response.data.peso.peso_corporal);
      }),
      {
        loading: "Cargando datos...",
        success: "Datos cargados",
        error: (err) => {
          console.log(err);
          return err.message;
        },
      }
    );
  };
  React.useEffect(() => {
    if (!loadUser()) {
      navigate("/");
    } else {
      cargarDatos();
    }
    const handleResize = () => {
      setWidth(window.innerWidth);
    };
    window.addEventListener("resize", handleResize);
  }, []);
  return (
    <React.Fragment>
      <div id="ver-progreso">
        <h1>Progreso del Asesorado</h1>
        <div className="header">
          <div className="first-row">
            <h2>Datos a Visualizar</h2>
            <select
              value={datoActual}
              onChange={(e) => {
                setDatoActual(e.target.value);
              }}
            >
              {datosGym.ejercicios && datosGym.ejercicios.length > 0 ? (
                <option value="1">Gym</option>
              ) : null}
              <option value="2">Peso Corporal</option>
            </select>
          </div>
          {datoActual === "1" &&
          datosGym.ejercicios &&
          datosGym.ejercicios.length > 0 ? (
            <div className="second-row">
              <h3>Ejercicio: </h3>
              <select
                value={ejercicioActual}
                onChange={(e) => {
                  setEjercicioActual(e.target.value);
                }}
              >
                {datosGym.ejercicios.map((dato) => {
                  return (
                    <option
                      key={`${dato._id}-${dato.nombre_ejercicio}`}
                      value={dato._id}
                    >
                      {dato.nombre_ejercicio}
                    </option>
                  );
                })}
              </select>
            </div>
          ) : (
            <> </>
          )}
        </div>
        <hr />

        <div className="visualization-graphs">
          <div className="first-row">
            <h2>Grafica a Observar</h2>
            <select
              value={grafica}
              onChange={(e) => {
                setGrafica(e.target.value);
              }}
            >
              <option value="1">Lineas</option>
              <option value="2">Barras</option>
              <option value="3">Tabla</option>
            </select>
          </div>
          <div className="graficos--container">
            {grafica === "1" ? (
              <div className="grafico">
                <h3>Gráfica de Lineas</h3>
                {datoActual === "1" &&
                datosGym.ejercicios &&
                datosGym.ejercicios.length > 0 ? (
                  <div className="grafica-lineas--container">
                    <Line
                      data={{
                        labels: datosGym.ejercicios
                          .find((ejercicio) => ejercicio._id === ejercicioActual)
                          .historia_pesos.map((dato) => {
                            let fecha = new Date(dato.fecha);
                            let dia = fecha.getDate();
                            let mes = fecha.getMonth() + 1;
                            let year = fecha.getFullYear();
                            return `${dia}/${mes}/${year}`;
                          }),
                        datasets: [
                          {
                            label: "Peso",
                            data: datosGym.ejercicios
                              .find((ejercicio) => ejercicio._id === ejercicioActual)
                              .historia_pesos.map((dato) => dato.peso),
                            fill: false,
                            borderColor: "rgba(75, 192, 192, 1)",
                            pointHoverBackgroundColor: "rgba(75, 192, 192, 1)",
                          },
                        ],
                      }}
                    />
                  </div>
                ) : datosPesoCorporal && datosPesoCorporal.length > 0 ? (
                  <Line
                    data={{
                      labels: datosPesoCorporal.map((dato) => {
                        let fecha = new Date(dato.fecha);
                        let dia = fecha.getDate();
                        let mes = fecha.getMonth() + 1;
                        let year = fecha.getFullYear();
                        return `${dia}/${mes}/${year}`;
                      }),
                      datasets: [
                        {
                          label: "Peso",
                          data: datosPesoCorporal.map((dato) => dato.peso),
                          fill: false,
                          borderColor: "rgba(75, 192, 192, 1)",
                          pointHoverBackgroundColor: "rgba(75, 192, 192, 1)",
                        },
                      ],
                    }}
                  />
                ) : (
                  <h1>No hay datos para mostrar</h1>
                )}
              </div>
            ) : grafica === "2" ? (
              <div className="grafico">
                <h3>Gráfica de Barras</h3>
                {datoActual === "1" &&
                datosGym.ejercicios &&
                datosGym.ejercicios.length > 0 ? (
                  <div className="grafica-lineas--container">
                    <Bar
                      data={{
                        labels: datosGym.ejercicios
                          .find((ejercicio) => ejercicio._id === ejercicioActual)
                          .historia_pesos.map((dato) => {
                            let fecha = new Date(dato.fecha);
                            let dia = fecha.getDate();
                            let mes = fecha.getMonth() + 1;
                            let year = fecha.getFullYear();
                            return `${dia}/${mes}/${year}`;
                          }),
                        datasets: [
                          {
                            label: "Peso",
                            data: datosGym.ejercicios
                              .find((ejercicio) => ejercicio._id === ejercicioActual)
                              .historia_pesos.map((dato) => dato.peso),
                            backgroundColor: "rgba(75,192,192,0.6)",
                            borderColor: "rgba(75,192,192,1)",
                            borderWidth: 1,
                          },
                        ],
                      }}
                    />
                  </div>
                ) : datosPesoCorporal && datosPesoCorporal.length > 0 ? (
                  <div className="grafica-lineas--container">
                    <Bar
                      data={{
                        labels: datosPesoCorporal.map((dato) => {
                          let fecha = new Date(dato.fecha);
                          let dia = fecha.getDate();
                          let mes = fecha.getMonth() + 1;
                          let year = fecha.getFullYear();
                          return `${dia}/${mes}/${year}`;
                        }),
                        datasets: [
                          {
                            label: "Peso",
                            data: datosPesoCorporal.map((dato) => dato.peso),
                            backgroundColor: "rgba(75,192,192,0.6)",
                            borderColor: "rgba(75,192,192,1)",
                            borderWidth: 1,
                          },
                        ],
                      }}
                    />
                  </div>
                ) : (
                  <h1>No hay datos para mostrar</h1>
                )}
              </div>
            ) : (
              <div className="grafico">
                <h3>Tabla Datos</h3>
                {datoActual === "1" &&
                datosGym.ejercicios &&
                datosGym.ejercicios.length > 0 ? (
                  <div className="tabla--container">
                    <table>
                      <thead>
                        <tr>
                          <th>Fecha</th>
                          <th>Peso</th>
                          <th>Repeticiones</th>
                        </tr>
                      </thead>
                      <tbody>
                        {datosGym.ejercicios
                          .find((ejercicio) => ejercicio._id === ejercicioActual)
                          .historia_pesos.map((dato) => {
                            let fecha = new Date(dato.fecha);
                            let dia = fecha.getDate();
                            let mes = fecha.getMonth() + 1;
                            let year = fecha.getFullYear();
                            return (
                              <tr key={`${dato.peso}-${dia}${fecha}`}>
                                <td>{`${dia}/${mes}/${year}`}</td>
                                <td>{dato.peso}</td>
                                <td>{dato.repeticiones}</td>
                              </tr>
                            );
                          })}
                      </tbody>
                    </table>
                  </div>
                ) : datosPesoCorporal && datosPesoCorporal.length > 0 ? (
                  <div className="tabla--container">
                    <table>
                      <thead>
                        <tr>
                          <th>Fecha</th>
                          <th>Peso</th>
                        </tr>
                      </thead>
                      <tbody>
                        {datosPesoCorporal.map((dato) => {
                          let fecha = new Date(dato.fecha);
                          let dia = fecha.getDate();
                          let mes = fecha.getMonth() + 1;
                          let year = fecha.getFullYear();
                          return (
                            <tr key={`${dato.peso}-${dia}${fecha}`}>
                              <td>{`${dia}/${mes}/${year}`}</td>
                              <td>{dato.peso}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <h1>No hay datos para mostrar</h1>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      <Toaster />
      {width < 550 ? <MobileAsesoradosMenu /> : null}
    </React.Fragment>
  );
}
