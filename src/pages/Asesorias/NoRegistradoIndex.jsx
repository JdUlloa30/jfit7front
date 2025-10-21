/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { GeneralContext } from "../../context/Index";
import toast, { Toaster } from "react-hot-toast";
import Chart from "chart.js/auto";
import { Bar } from "react-chartjs-2";
import ChartDataLabels from "chartjs-plugin-datalabels";
import MobileAsesoradosMenu from "../../components/Menus/MobileAsesoradosMenu";
import "../../scss/Asesorias/noRegistradoIndex.scss";

export default function NoRegistradoIndex() {
  const navigate = useNavigate();
  const { preguntasYRespuestas, setMembresia } = React.useContext(GeneralContext);
  const [width, setWidth] = React.useState(window.innerWidth);
  const data = {
    labels: ["Pregunta 1", "Pregunta 2", "Pregunta 3", "Pregunta 4"],
    datasets: [
      {
        data: Array.from({ length: 4 }, () => Math.floor(Math.random() * 61) + 40),
        backgroundColor: [
          "rgba(123, 1, 0, 0.8)",
          "rgba(48, 49, 62, 0.8)",
          "rgba(226, 161, 101, 0.8)",
          "rgba(0, 0, 0, 0.8)",
        ],
        borderColor: [
          "rgba(118, 1, 0, 1)",
          "rgba(48, 49, 62, 1)",
          "rgba(226, 161, 101, 1)",
          "rgba(0, 0, 0, 1)",
        ],
        borderWidth: 1,
      },
    ],
  };
  const opciones = {
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
      },
    },
    plugins: {
      datalabels: {
        anchor: "end",
        align: "end",
        formatter: (value) => `${value}%`,
        color: "black",
        display: true,
      },
      legend: {
        display: false,
      },
    },
  };

  React.useEffect(() => {
    toast(
      (t) => (
        <span style={{ display: "flex", alignItems: "center" }}>
          <span style={{ marginRight: "8px" }}>
            Por el momento el Registro es gratis ven y unetenos
          </span>
        </span>
      ),
      {
        duration: 5000,
        style: {
          borderRadius: "10px",
          background: "#333",
          color: "#fff",
        },
      }
    );
    const handleResize = () => {
      console.log(preguntasYRespuestas);
      setWidth(window.innerWidth);
    };
    window.addEventListener("resize", handleResize);
  }, []);
  return (
    <React.Fragment>
      <div id="no-registrado--container">
        <div className="first-row">
          <h3 onClick={() => console.log(preguntasYRespuestas)}>
            Hola, {preguntasYRespuestas.get(2)}{" "}
          </h3>
          <i
            className="bi bi-arrow-left-circle-fill"
            onClick={() => navigate("/")}
          ></i>
        </div>
        {/* <p onClick={() => console.log(preguntasYRespuestas)}>
          mosrear preg y repsuestas
        </p> */}
        <div className="graficas--container">
          <h4>Similitud Respuestas con Otros Asesorados</h4>
          <Bar data={data} options={opciones} />
        </div>
        <div className="opciones-plan--container">
          <div className="mas-similar--container">
            <h3>
              La primera es la opción que pensamos más se adecua a tus necesidades
            </h3>
            <div
              className="plan--container"
              onClick={() => {
                setMembresia("basica");
                navigate("/auth");
              }}
            >
              <div className="izquierda">
                <h3>Plan</h3>
                <h3>Básico</h3>
                <p>Gratis</p>
              </div>
              <div className="derecha">
                <h3>Incluye:</h3>
                <p>Acceso a 4 Asesorías</p>
                <p>Acceso a 4 Asesorías</p>
                <p>Acceso a 4 Asesorías</p>
              </div>
            </div>
          </div>
          <div className="resto--container">
            <div
              className="plan--container"
              onClick={() => {
                // setMembresia("medio");
                // navigate("/registro");
                toast.error("Por el momento no esta disponible", {
                  duration: 750,
                });
              }}
            >
              <div className="izquierda">
                <h3>Plan</h3>
                <h3>Medio</h3>
                <p>30$ Mes</p>
                <p>130$ Año</p>
              </div>
              <div className="derecha">
                <h3>Incluye:</h3>
                <p>Acceso a 4 Asesorías</p>
                <p>Acceso a 4 Asesorías</p>
                <p>Acceso a 4 Asesorías</p>
              </div>
            </div>
            <div
              className="plan--container"
              onClick={() => {
                // setMembresia("premium");
                // navigate("/registro");
                toast.error("Por el momento no esta disponible", {
                  duration: 750,
                });
              }}
            >
              <div className="izquierda">
                <h3>Plan</h3>
                <h3>Premium</h3>
                <p>45$ Mes</p>
                <p>200$ Año</p>
              </div>
              <div className="derecha">
                <h3>Incluye:</h3>
                <p>Acceso a 4 Asesorías</p>
                <p>Acceso a 4 Asesorías</p>
                <p>Acceso a 4 Asesorías</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Toaster />
      {/* {width < 550 ? <MobileAsesoradosMenu /> : null} */}
    </React.Fragment>
  );
}
