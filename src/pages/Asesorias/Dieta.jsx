/* eslint-disable react-hooks/exhaustive-deps */
import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { GeneralContext } from "../../context/Index";
import toast, { Toaster } from "react-hot-toast";
import MobileAsesoradosMenu from "../../components/Menus/MobileAsesoradosMenu";
import RegresoRojo from "../../assets/imgs/regreso-rojo.png";
import Sarms1 from "../../assets/imgs/sarms1.png";
import "../../scss/Asesorias/dieta.scss";

export default function Dieta() {
  const navigate = useNavigate();
  const { loadUser, user } = React.useContext(GeneralContext);
  const [width, setWidth] = React.useState(window.innerWidth);
  const diasSemana = [
    "Domingo",
    "Lunes",
    "Martes",
    "Miercoles",
    "Jueves",
    "Viernes",
    "Sabado",
  ];
  const [diaActual, setDiaActual] = React.useState(diasSemana[new Date().getDay()]);
  const [dietaCompleta, setDietaCompleta] = React.useState([]);
  const [dieta, setDieta] = React.useState([]);
  const moverDia = (direccion) => {
    let diaActualIndex = diasSemana.indexOf(diaActual);
    if (direccion === "adelante") {
      if (diaActualIndex === 6) {
        setDiaActual(diasSemana[0]);
      } else {
        setDiaActual(diasSemana[diaActualIndex + 1]);
      }
    } else if (direccion === "regreso") {
      if (diaActualIndex === 0) {
        setDiaActual(diasSemana[6]);
      } else {
        setDiaActual(diasSemana[diaActualIndex - 1]);
      }
    } else {
      setDiaActual(diaActual);
    }
  };
  const CargarDieta = async () => {
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: process.env.REACT_APP_BACKEND_URI + "dieta/user/",
      headers: {
        Authorization: `Bearer ${user.token}`,
      },
    };
    await toast.promise(
      axios.request(config).then((response) => {
        setDietaCompleta(response.data.dietas[0]);
        cargarDietaDiaActual();
      }),
      {
        loading: "Cargando Dieta...",
        success: "Dieta cargada",
        error: (err) => `${err.response.data.msg}`,
      },
      {
        duration: 500,
      }
    );
  };
  const cargarDietaDiaActual = () => {
    if (dietaCompleta ? dietaCompleta.length !== 0 : false) {
      dietaCompleta.dias.forEach((item, index) => {
        if (item.nombre_dia.toLowerCase().includes(diaActual.toLowerCase())) {
          setDieta(item.comidas);
        }
      });
    }
  };
  React.useEffect(() => {
    cargarDietaDiaActual();
  }, [diaActual, dietaCompleta]);
  React.useEffect(() => {
    if (!loadUser()) {
      navigate("/");
    } else {
      CargarDieta();
    }
    const handleResize = () => {
      setWidth(window.innerWidth);
    };
    window.addEventListener("resize", handleResize);
  }, []);
  return (
    <React.Fragment>
      <div id="dieta">
        <div className="header">
          <img
            src={RegresoRojo}
            alt="Flecha de regreso"
            onClick={() => moverDia("regreso")}
          />
          <h3>{diaActual}</h3>
          <img
            src={RegresoRojo}
            alt="Flecha de regreso"
            onClick={() => moverDia("adelante")}
          />
        </div>
        <div className="comidas--container">
          {dieta.map((item, index) => {
            return (
              <React.Fragment key={index}>
                <h3>{item.nombre}</h3>
                <div className="comidas-opciones--container" key={index}>
                  {item.opciones.map((opcion, index2) => {
                    return (
                      <div className="opcion" key={`${index2}-ham`}>
                        <div className="izquierda">
                          <img src={opcion.img ? opcion.img : Sarms1} alt="Sarms" />
                        </div>
                        <div className="derecha">
                          <h3>{opcion.nombre}</h3>
                          {opcion.alimentos_opcion
                            ? opcion.alimentos_opcion.map((alimento, index3) => {
                                return (
                                  <p key={`${alimento.alimento}-${index3}`}>{`${
                                    alimento.alimento
                                  } - ${alimento.cantidad} ${
                                    alimento.unidad === "unidades"
                                      ? ""
                                      : alimento.unidad
                                  }`}</p>
                                );
                              })
                            : null}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </React.Fragment>
            );
          })}
        </div>
        <div className="button--container">
          <button>Tabla Equivalencias</button>
        </div>
      </div>
      <Toaster />
      {width < 550 ? <MobileAsesoradosMenu /> : null}
    </React.Fragment>
  );
}
