/* eslint-disable react-hooks/exhaustive-deps */
import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { GeneralContext } from "../context/Index";
import toast, { Toaster } from "react-hot-toast";
import "../scss/auth.scss";

// 🔧 BASE de API (local por defecto)
const API_ROOT = process.env.REACT_APP_API_ROOT || "http://localhost:4000";

export default function Auth() {
  const navigate = useNavigate();
  const { loadUser, setUser, saveUser, preguntasYRespuestas, membresia } =
    React.useContext(GeneralContext);
  const [login, setLogin] = React.useState(true);
  const [loggingIn, setLoggingIn] = React.useState(false);

  const handleLoginFormSubmit = async (e) => {
    e.preventDefault();
    setLoggingIn(true);

    const data = JSON.stringify({
      emailTel: e.target.elements.emailTel.value,
      contrasenia: e.target.elements.contrasenia.value,
    });

    const config = {
      method: "post",
      maxBodyLength: Infinity,
      url: `${API_ROOT}/api/v1/auth/login`,
      headers: { "Content-Type": "application/json" },
      data,
    };

    toast.promise(
      axios.request(config).then(async (response) => {
        await setUser(response.data);
        await saveUser(response.data);
        setLoggingIn(false);
        navigate("/asesorias");
      }),
      {
        loading: "Iniciando Sesión...",
        success: <b>Inicio de Sesión Exitoso</b>,
        error: (err) => {
          setLoggingIn(false);
          return `${err?.response?.data?.msg || "Error inesperado"}`;
        },
      }
    );
  };

  const handleRegisterFormSubmit = async (e) => {
    e.preventDefault();
    setLoggingIn(true);

    if (!preguntasYRespuestas.size > 0) {
      toast(
        (t) => (
          <span style={{ display: "flex", alignItems: "center" }}>
            <span style={{ marginRight: "8px" }}>
              Responda las preguntas para poder registrarse
            </span>
            <button
              style={{ padding: "5px 10px", fontSize: "14px" }}
              onClick={() => {
                navigate("/asesorias/no-registrado/preguntas");
                toast.dismiss(t.id);
              }}
            >
              Responder
            </button>
          </span>
        ),
        {
          duration: 5000,
          style: { borderRadius: "10px", background: "#333", color: "#fff" },
        }
      );
      setLoggingIn(false);
      return;
    }

    if (!e.target.elements.membresia.value === "basica") {
      toast.error("Solo se permite membresía básica por el momento");
      setLoggingIn(false);
      return;
    }

    const data = JSON.stringify({
      secretKey: "",
      user: {
        nombre: e.target.elements.nombre.value,
        email: e.target.elements.email.value,
        password: e.target.elements.contrasenia.value,
        telefono: e.target.elements.telefono.value,
        direccion: e.target.elements.direccion.value,
        altura: e.target.elements.altura.value.match(/[\d.]+/)[0],
        preguntas: [
          {
            pregunta: "¿Cuál es tu peso?",
            respuesta: preguntasYRespuestas.get(4).match(/[\d.]+/)[0],
          },
          {
            pregunta: "¿Cuál es tu altura?",
            respuesta: preguntasYRespuestas.get(3).match(/[\d.]+/)[0],
          },
          { pregunta: "¿Como te sientes hoy?", respuesta: preguntasYRespuestas.get(1) },
          { pregunta: "¿Cuál es tu objetivo?", respuesta: preguntasYRespuestas.get(5) },
        ],
      },
      extra_data: {
        membresia: e.target.elements.membresia.value,
        peso: e.target.elements.peso.value.match(/[\d.]+/)[0],
      },
      secreto: { secreto: process.env.REACT_APP_SECRET_KEY },
    });

    const config = {
      method: "post",
      maxBodyLength: Infinity,
      url: `${API_ROOT}/api/v1/auth/register`,
      headers: { "Content-Type": "application/json" },
      data,
    };

    const toastId = toast.loading("Registrando...");

    axios
      .request(config)
      .then(async (response) => {
        try {
          await setUser(response.data);
          await saveUser(response.data);
          toast.dismiss(toastId);
          toast.success("Registro exitoso");
          setLoggingIn(false);
          navigate("/asesorias");
        } catch (e) {
          console.error("Error in setUser or saveUser:", e);
          toast.dismiss(toastId);
          toast.error("Error inesperado");
          setLoggingIn(false);
        }
      })
      .catch((err) => {
        console.error("Error en la solicitud:", err);
        const errorMessage = err.response?.data?.msg || "Error inesperado";
        toast.dismiss(toastId);
        toast.error(errorMessage);
        setLoggingIn(false);
      });
  };

  React.useEffect(() => {
    if (loadUser()) {
      toast.success("Usuario ya logueado");
      navigate("/asesorias");
    }
  }, []);

  return (
    <React.Fragment>
      <div id="auth">
        <div className="auth--container">
          {login ? (
            <div className="login--container">
              <div className="header--container">
                <i className="bi bi-arrow-left-circle-fill" onClick={() => navigate("/")}></i>
                <h1>Iniciar Sesión</h1>
              </div>
              <form onSubmit={handleLoginFormSubmit}>
                <div className="input--container">
                  <label htmlFor="email">Email o Telefono</label>
                  <input type="text" name="emailTel" placeholder="Email o Telefono" />
                </div>
                <div className="input--container">
                  <label htmlFor="password">Contraseña</label>
                  <input type="password" name="contrasenia" placeholder="Contraseña" />
                </div>
                <button type="submit" disabled={loggingIn}>
                  Iniciar Sesión
                </button>
              </form>
              <p>
                No tienes Cuenta? <span onClick={() => setLogin(false)}>Registrate</span>
              </p>
            </div>
          ) : (
            <div className={login ? "register--container" : "register--container register--active"}>
              <div className="header--container">
                <i className="bi bi-arrow-left-circle-fill" onClick={() => navigate("/")}></i>
                <h1>Registrarse</h1>
              </div>
              <form onSubmit={handleRegisterFormSubmit}>
                <div className="input--container">
                  <label htmlFor="name">Nombre</label>
                  <input
                    type="name"
                    placeholder="Nombre"
                    name="nombre"
                    value={preguntasYRespuestas.get(2) ? preguntasYRespuestas.get(2) : ""}
                    readOnly={!!preguntasYRespuestas.get(2)}
                  />
                </div>
                <div className="input--container">
                  <label htmlFor="email">Email</label>
                  <input type="email" placeholder="Email" name="email" />
                </div>
                <div className="input--container">
                  <label htmlFor="altura">Altura</label>
                  <input
                    type="text"
                    placeholder="Altura"
                    name="altura"
                    value={preguntasYRespuestas.get(3) ? preguntasYRespuestas.get(3) : ""}
                    readOnly={!!preguntasYRespuestas.get(3)}
                  />
                </div>
                <div className="input--container">
                  <label htmlFor="peso">Peso</label>
                  <input
                    type="text"
                    placeholder="Peso"
                    name="peso"
                    value={preguntasYRespuestas.get(4) ? preguntasYRespuestas.get(4) : ""}
                    readOnly={!!preguntasYRespuestas.get(4)}
                  />
                </div>
                <div className="input--container">
                  <label htmlFor="phone">Telefono</label>
                  <input type="phone" placeholder="Telefono" name="telefono" />
                </div>
                <div className="input--container">
                  <label htmlFor="mem">Membresía: </label>
                  <select name="membresia" id="membresia" value={membresia || "basica"} readOnly>
                    <option value="basica">Membresía Basica</option>
                    <option value="media">Membresía Media</option>
                    <option value="premium">Membresía Premium</option>
                  </select>
                </div>
                <div className="input--container">
                  <label htmlFor="password">Contraseña</label>
                  <input type="password" placeholder="Contraseña" name="contrasenia" />
                </div>
                <div className="input--container">
                  <label htmlFor="address">Direccion</label>
                  <textarea placeholder="Direccion" name="direccion" />
                </div>
                <button type="submit" disabled={loggingIn}>
                  Registrarse
                </button>
              </form>
              <p>
                Ya tienes Cuenta? <span onClick={() => setLogin(true)}>Inicia Sesion</span>
              </p>
            </div>
          )}
        </div>
      </div>
      <Toaster />
    </React.Fragment>
  );
}
