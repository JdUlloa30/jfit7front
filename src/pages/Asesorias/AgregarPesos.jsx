/* eslint-disable react-hooks/exhaustive-deps */
import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { GeneralContext } from "../../context/Index";
import toast, { Toaster } from "react-hot-toast";
import MobileAsesoradosMenu from "../../components/Menus/MobileAsesoradosMenu";
import "../../scss/Asesorias/agregarPesos.scss";

export default function AgregarPesos() {
  const navigate = useNavigate();
  const { loadUser, user } = React.useContext(GeneralContext);
  const [width, setWidth] = React.useState(window.innerWidth);
  const [ejercicio, setEjercicio] = React.useState("1");
  const [ejercicios, setEjercicios] = React.useState([]);
  const [fecha, setFecha] = React.useState("");
  const [peso, setPeso] = React.useState("");
  const [repeticiones, setRepeticiones] = React.useState("");
  const CargarEjercicios = () => {
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: process.env.REACT_APP_BACKEND_URI + "ejercicio/",
      headers: {
        Authorization: `Bearer ${user.token}`,
      },
    };
    toast.promise(
      axios.request(config).then((response) => {
        setEjercicios(
          response.data.ejercicios.filter((ejercicio) => ejercicio.tipo === "pesas")
        );
      }),
      {
        loading: "Cargando Ejercicios...",
        success: "Ejercicios Cargados",
        error: "Error al cargar ejercicios, intenta de nuevo",
      }
    );
  };
  const guardarPesos = () => {
    if(!fecha || !peso || !repeticiones){
      toast.error("Debes llenar todos los campos");
      return;
    }
    let data = JSON.stringify({
      ejercicio: {
        nombre: ejercicios[ejercicio].nombre,
        peso: peso,
        repeticiones: repeticiones,
        fecha: fecha,
      },
    });

    let config = {
      method: "patch",
      maxBodyLength: Infinity,
      url: process.env.REACT_APP_BACKEND_URI + "progreso/ejercicio",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${user.token}`,
      },
      data: data,
    };
    toast.promise(axios.request(config), {
      loading: "Guardando...",
      success: "Guardado con exito",
      error: (err) => {
        console.log(err);
        return `${err.response.data.msg}`;
      },
    });
  };
  React.useEffect(() => {
    if (!loadUser()) {
      navigate("/");
    } else {
      CargarEjercicios();
    }
    const handleResize = () => {
      setWidth(window.innerWidth);
    };
    window.addEventListener("resize", handleResize);
  }, []);
  return (
    <React.Fragment>
      <div id="agregar-pesos">
        <h2>Agregar Pesos</h2>
        <div className="agregar-peso--container">
          <div className="header--container">
            <div className="item--container">
              <h3>Fecha: </h3>
              <input
                type="date"
                value={fecha}
                onChange={(e) => setFecha(e.target.value)}
              />
            </div>
            <div className="item--container">
              <h3>Ejercicio: </h3>
              <select
                value={ejercicio}
                onChange={(e) => setEjercicio(e.target.value)}
              >
                {ejercicios.map((ejercicio, index) => {
                  return (
                    <option
                      key={`${ejercicio._id}-ejercicio:${ejercicio.nombre}`}
                      value={index}
                    >
                      {ejercicio.nombre}
                    </option>
                  );
                })}
              </select>
            </div>
          </div>
          <hr />
          <div className="body--container">
            <div className="item--container">
              <h3>Peso en Kg</h3>
              <input
                type="number"
                value={peso}
                onChange={(e) => setPeso(e.target.value)}
              />
            </div>
            <div className="item--container">
              <h3>Repeticiones</h3>
              <input
                type="number"
                value={repeticiones}
                onChange={(e) => setRepeticiones(e.target.value)}
              />
            </div>
          </div>
          <div className="footer--container">
            <button onClick={() => guardarPesos()}>Guardar</button>
          </div>
        </div>
      </div>
      <Toaster position="top-center" reverseOrder={false} />
      {width < 550 ? <MobileAsesoradosMenu /> : null}
    </React.Fragment>
  );
}
