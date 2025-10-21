/* eslint-disable no-unused-vars */
import React from "react";
import { useNavigate } from "react-router-dom";
import { GeneralContext } from "../../context/Index";
import Pregunta4 from "../../assets/imgs/preguntas4.jpeg";
import Pregunta5 from "../../assets/imgs/preguntas5.jpeg";
import "../../scss/Asesorias/asesoriasPreguntas.scss";

export default function AsesoriasPreguntas() {
  const navigate = useNavigate();
  const { setPreguntasYRespuestas } = React.useContext(GeneralContext);
  const preguntas = [
    {
      id: 1,
      pregunta: "¿Como te sientes hoy?",
      img: Pregunta5,
      picker: true,

      respuestas: [
        {
          id: 1,
          respuesta: "Muy Bien",
        },
        {
          id: 2,
          respuesta: "Han sido malos dias",
        },
        {
          id: 3,
          respuesta: "Normal",
        },

        {
          id: 4,
          respuesta: "Prefiero no hablar de eso",
        },
      ],
    },
    {
      id: 2,
      pregunta: "¿Como te llamas?",
      img: Pregunta4,
      picker: false,
    },
    {
      id: 3,
      pregunta: "¿Cuanto mides?",
      img: Pregunta5,

      picker: false,
    },
    {
      id: 4,
      pregunta: "¿Cuanto pesas?",
      img: Pregunta4,
      picker: false,
    },
    {
      id: 5,
      pregunta: "¿Cual es tu objetivo?",
      img: Pregunta5,
      picker: true,
      respuestas: [
        {
          id: 1,
          respuesta: "Perder peso",
        },
        {
          id: 2,
          respuesta: "Ganar masa muscular",
        },
        {
          id: 3,
          respuesta: "Mantenerme en forma",
        },
        {
          id: 4,
          respuesta: "Mejorar mi salud",
        },
      ],
    },
  ];
  const [preguntaActual, setPreguntaActual] = React.useState(0);
  const [respuestas, setRespuestas] = React.useState(new Map());
  const [respuestaActual, setRespuestaActual] = React.useState(
    preguntas[preguntaActual].picker
      ? preguntas[preguntaActual].respuestas[0].respuesta
      : ""
  );
  const guardarRespuestas = () => {
    setPreguntasYRespuestas(respuestas);
  };

  const [width, setWidth] = React.useState(window.innerWidth);
  React.useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth);
    };
    window.addEventListener("resize", handleResize);
  }, []);
  return (
    <React.Fragment>
      <div id="asesorias-preguntas">
        <div className="pregunta">
          <img src={preguntas[preguntaActual].img} alt="" />
          <h1>{preguntas[preguntaActual].pregunta}</h1>
          {preguntas[preguntaActual].picker ? (
            <select
              value={respuestaActual}
              onChange={(e) => setRespuestaActual(e.target.value)}
            >
              {preguntas[preguntaActual].respuestas.map((respuesta) => (
                <option key={respuesta.id} value={respuesta.respuesta}>
                  {respuesta.respuesta}
                </option>
              ))}
            </select>
          ) : (
            <input
              type="text"
              value={respuestaActual}
              onChange={(e) => setRespuestaActual(e.target.value)}
            />
          )}
          <div className="lasts--container">
            <div className="points--container">
              {preguntas.map((pregunta, index) => {
                return (
                  <svg
                    width="20"
                    height="20"
                    key={index}
                    className={preguntaActual === index ? "activo" : "inactivo"}
                  >
                    <circle cx="10" cy="10" r="10" />
                  </svg>
                );
              })}
            </div>
            <div className="botones--container">
              <button
                onClick={() => {
                  if (preguntaActual > 0) {
                    setPreguntaActual(preguntaActual - 1);
                    setRespuestaActual(
                      respuestas.get(preguntas[preguntaActual - 1].id)
                    );
                  }
                }}
              >
                Anterior
              </button>
              <button
                onClick={() => {
                  if (preguntaActual < preguntas.length - 1) {
                    setPreguntaActual(preguntaActual + 1);
                    respuestas.set(preguntas[preguntaActual].id, respuestaActual);
                    setRespuestaActual(
                      preguntas[preguntaActual + 1].picker
                        ? preguntas[preguntaActual + 1].respuestas[0].respuesta
                        : ""
                    );
                  } else {
                    respuestas.set(preguntas[preguntaActual].id, respuestaActual);
                    guardarRespuestas();
                    navigate("/asesorias/no-registrado/index");
                  }
                }}
              >
                Siguiente
              </button>
            </div>
          </div>
        </div>
      </div>
      {width >= 550 ? (
        <div id="overlay-computador">
          <h1>AUN NO DISPONIBLE SI NO ES EN CELULAR O TABLET</h1>
          <button onClick={() => navigate("/")}>VOLVER</button>
        </div>
      ) : null}
    </React.Fragment>
  );
}
