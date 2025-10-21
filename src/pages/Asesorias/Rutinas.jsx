/* eslint-disable react-hooks/exhaustive-deps */
import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { GeneralContext } from "../../context/Index";
import toast, { Toaster } from "react-hot-toast";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import MobileAsesoradosMenu from "../../components/Menus/MobileAsesoradosMenu";
import "../../scss/Asesorias/rutinas.scss";

export default function Rutinas() {
  const navigate = useNavigate();
  const { loadUser, user } = React.useContext(GeneralContext);
  const diasSemana = [
    "Lunes",
    "Martes",
    "Miercoles",
    "Jueves",
    "Viernes",
    "Sabado",
    "Domingo",
  ];
  const [width, setWidth] = React.useState(window.innerWidth);
  const diaActual =
    diasSemana[new Date().getDay()] === "Domingo"
      ? "Lunes"
      : diasSemana[new Date().getDay()];
  const [rutina, setRutina] = React.useState(null);
  const [percentage, setPercentage] = React.useState(0);
  const handlePercentageChange = () => {
    const ejercicios = document.querySelectorAll(".rutina--container .item input");
    let contador = 0;
    for (let i = 0; i < ejercicios.length; i++) {
      if (ejercicios[i].checked) {
        contador++;
      }
    }
    setPercentage(parseInt((contador * 100) / ejercicios.length));
  };
  const cargarRutina = () => {
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: process.env.REACT_APP_BACKEND_URI + "rutina/",
      headers: {
        Authorization: `Bearer ${user.token}`,
      },
    };
    toast.promise(
      axios.request(config).then((response) => {
        let rutinaAux = response.data.rutinas[0];
        let rutinaDiaActual = rutinaAux.dias.find((dia) => {
          return dia.dia.toLowerCase().includes(diaActual.toLowerCase());
        });
        setRutina(rutinaDiaActual);
      }),
      {
        loading: "Cargando Rutina...",
        success: "Rutina cargada",
        error: (err) => `No se pudo cargar la rutina del usuario`,
      }
    );
  };

  const handleRegistroPesos = (e) => {
    e.preventDefault();
    const promesasEjercicios = rutina.ejercicios
      .filter((ejercicio) => ejercicio.tipo === "pesas")
      .map((ejercicio) => {
        return new Promise((resolve, reject) => {
          const data = JSON.stringify({
            ejercicio: {
              nombre: ejercicio.nombre,
              peso: e.target.elements[ejercicio.nombre].value,
              repeticiones: ejercicio.repeticiones,
            },
          });

          const config = {
            method: "patch",
            maxBodyLength: Infinity,
            url: process.env.REACT_APP_BACKEND_URI + "ejercicio",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${user.token}`,
            },
            data: data,
          };

          axios
            .request(config)
            .then((response) => {
              resolve(response);
            })
            .catch((error) => {
              reject(error);
            });
        });
      });

    toast.promise(Promise.all(promesasEjercicios), {
      loading: "Guardando pesos...",
      success: "Pesos guardados",
      error: (err) => `${err.response.data.msg}`,
    });
  };

  React.useEffect(() => {
    if (!loadUser()) {
      navigate("/");
    } else {
      cargarRutina();
    }
    const handleResize = () => {
      setWidth(window.innerWidth);
    };
    window.addEventListener("resize", handleResize);
  }, []);
  return (
    <React.Fragment>
      <div id="rutinas">
        <div className="header">
          <CircularProgressbar
            strokeWidth={15}
            value={percentage}
            text={``}
            styles={buildStyles({
              textColor: "#fff", // Color del texto
              pathColor: "#800100", // Color de la barra de progreso
              trailColor: "#d6d6d6", // Color del fondo
            })}
          />
          <p>{`${percentage}% Completada`}</p>
        </div>
        <h3>Rutina de Hoy</h3>
        <div className="rutina--container">
          <div className="left">
            <i className="bi bi-lightning-charge-fill"></i>
            <div className="textos">
              <h3>{rutina ? rutina.calorias_a_quemar : "0000"}</h3>
              <h3>Calorias</h3>
            </div>
          </div>
          <div className="rigth">
            {rutina
              ? rutina.ejercicios.map((ejercicio, index) => {
                  return (
                    <div className="item" key={`ejercicio${index}`}>
                      <div className="izquiera">
                        <h3>
                          {ejercicio.nombre}{" "}
                          <span>{`${ejercicio.series}x${ejercicio.repeticiones}`}</span>
                        </h3>
                        <p>{ejercicio.leyenda}</p>
                      </div>
                      <input
                        type="checkbox"
                        name={`ejercicio${index}`}
                        id=""
                        onChange={() => handlePercentageChange()}
                      />
                    </div>
                  );
                })
              : null}
          </div>
        </div>
        <h3>Registro Pesos</h3>
        <form onSubmit={handleRegistroPesos}>
          <div className="registro--container">
            {rutina
              ? rutina.ejercicios
                  .filter((ejercicio) => ejercicio.tipo === "pesas")
                  .map((ejercicio, index) => {
                    return (
                      <input
                        type="text"
                        placeholder={ejercicio.nombre}
                        className="ejercicos-pesos"
                        name={ejercicio.nombre}
                        key={`ejercicio2${index}`}
                      />
                    );
                  })
              : null}
          </div>
          <div className="button--container">
            <button type="submit">Guardar</button>
          </div>
        </form>
      </div>
      <Toaster />
      {width < 550 ? <MobileAsesoradosMenu /> : null}
    </React.Fragment>
  );
}
