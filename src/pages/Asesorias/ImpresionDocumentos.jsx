/* eslint-disable react-hooks/exhaustive-deps */
import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { GeneralContext } from "../../context/Index";
import toast, { Toaster } from "react-hot-toast";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  PDFDownloadLink,
} from "@react-pdf/renderer";
import MobileAsesoradosMenu from "../../components/Menus/MobileAsesoradosMenu";
import "../../scss/Asesorias/impresionDocumentos.scss";

export default function ImpresionDocumentos() {
  const navigate = useNavigate();
  const { loadUser, user } = React.useContext(GeneralContext);
  const [width, setWidth] = React.useState(window.innerWidth);
  const [Dieta, setDieta] = React.useState();
  const [Rutina, setRutina] = React.useState();
  const cargarDietaRutina = async () => {
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: process.env.REACT_APP_BACKEND_URI + "rutina/",
      headers: {
        Authorization: `Bearer ${user.token}`,
      },
    };

    await toast.promise(
      axios.request(config).then((response) => {
        console.log(response.data.rutinas[0]);
        setRutina(response.data.rutinas[0]);
      }),
      {
        loading: "Cargando Rutina...",
        success: "Rutina Cargada",
        error: "Error al cargar rutina, intenta de nuevo",
      }
    );
    config = {
      method: "get",
      maxBodyLength: Infinity,
      url: process.env.REACT_APP_BACKEND_URI + "dieta/user/",
      headers: {
        Authorization: `Bearer ${user.token}`,
      },
    };

    await toast.promise(
      axios.request(config).then((response) => {
        console.log(response.data.dietas[0]);
        setDieta(response.data.dietas[0]);
      }),
      {
        loading: "Cargando Dieta...",
        success: "Dieta Cargada",
        error: "Error al cargar dieta, intenta de nuevo",
      }
    );
  };
  const styles = StyleSheet.create({
    page: {
      flexDirection: "column",
      alignItems: "flex-start",
      justifyContent: "center",
      padding: 40,
    },
    title: {
      width: "100%",
      marginBottom: 10,
      textAlign: "left",
      fontSize: "24px",
      color: "#800100",
    },
    titleRutina: {
      width: "100%",
      marginBottom: 20,
      textAlign: "left",
      fontSize: "24px",
      color: "#800100",
    },
    dietaNombre: {
      width: "100%",
      marginBottom: 10,
      textAlign: "center",
      fontSize: "20px",
      fontWeight: "900",
    },
    dietaContainer: {
      width: "100%",
      display: "flex",
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent: "flex-start",
      alignItems: "center",
      marginBottom: 10,
    },
    dietaOpcionView: {
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      justifyContent: "center",
      marginBottom: 10,
      marginRight: 20,
    },
    opcionTitle: {
      fontSize: "16px",
      marginBottom: 5,
      color: "#800100",
    },
    opcionTextContainer: {
      display: "flex",
      flexDirection: "row",
      alignItems: "flex-start",
      justifyContent: "center",
      marginBottom: 5,
    },
    textNombreComida: {
      fontSize: "14px",
      marginRight: 3,
    },
    textComida: {
      fontSize: "14px",
    },
    ejercicioTitulo: {
      width: "100%",
      textAlign: "center",
      marginBottom: 15,
      fontSize: "22px",
      fontWeight: "900",
      color: "#800100",
    },
    ejercicioValorInicial: {
      marginLeft: 10,
      fontSize: "20px",
      fontWeight: "normal",
    },
    ejercicioValor: {
      marginLeft: 10,
      marginBottom: 30,
      fontSize: "10px",
      fontWeight: "normal",
      opacity: 0.8,
    },
    text: {
      fontSize: "24px",
    },
  });
  const generatePdf = () => {
    return (
      <Document>
        {Dieta
          ? Dieta.dias.map((dia, index) => {
              return (
                <Page size="A4">
                  <View id="view-principal" style={styles.page}>
                    <Text className="title" style={styles.title}>
                      Dieta - {dia.nombre_dia}
                    </Text>
                    {dia.comidas.map((item, index) => {
                      return (
                        <React.Fragment key={index}>
                          <Text className="dieta-nombre" style={styles.dietaNombre}>
                            {item.nombre}
                          </Text>
                          <View style={styles.dietaContainer}>
                            {item.opciones.map((opcion, index) => {
                              return (
                                <View
                                  key={`${index}-opcion`}
                                  style={styles.dietaOpcionView}
                                >
                                  <Text
                                    className="opcion-title"
                                    style={styles.opcionTitle}
                                  >
                                    Opción {index + 1}
                                  </Text>
                                  {opcion.alimentos_opcion.map((comida, index) => {
                                    return (
                                      <React.Fragment key={index}>
                                        <Text
                                          className="opcion-text-container"
                                          style={styles.opcionTextContainer}
                                        >
                                          <Text
                                            className="text-nombre-comida"
                                            style={styles.textNombreComida}
                                          >
                                            {`${comida.alimento}`}{" "}
                                          </Text>
                                          <Text
                                            className="text"
                                            style={styles.textComida}
                                          >{`${comida.cantidad} ${
                                            comida.unidad.toLowerCase() ===
                                            "unidades"
                                              ? " "
                                              : comida.unidad
                                          }`}</Text>
                                        </Text>
                                      </React.Fragment>
                                    );
                                  })}
                                </View>
                              );
                            })}
                          </View>
                        </React.Fragment>
                      );
                    })}
                  </View>
                </Page>
              );
            })
          : null}

        {Rutina
          ? Rutina.dias.map((dia, index) => {
              return (
                <Page size="A4">
                  <View style={styles.page} id="view-principal">
                    <Text className="title" style={styles.titleRutina}>
                      Rutina - {dia.dia}
                    </Text>
                    {dia.ejercicios.map((ejercicio, index) => {
                      return (
                        <React.Fragment key={index}>
                          <Text
                            className="text-ejercicios"
                            style={styles.ejercicioTitulo}
                          >
                            Ejercicio {index + 1}
                          </Text>
                          <Text
                            className="text-ejercicios"
                            style={styles.ejercicioValorInicial}
                          >{`${ejercicio.nombre} ${ejercicio.series} x ${ejercicio.repeticiones}`}</Text>
                          <Text
                            className="desc-ejercicios"
                            style={styles.ejercicioValor}
                          >
                            {ejercicio.descripcion}
                          </Text>
                        </React.Fragment>
                      );
                    })}
                  </View>
                </Page>
              );
            })
          : null}
      </Document>
    );
  };

  React.useEffect(() => {
    if (!loadUser()) {
      navigate("/");
    } else {
      cargarDietaRutina();
    }
    const handleResize = () => {
      setWidth(window.innerWidth);
    };
    window.addEventListener("resize", handleResize);
  }, []);
  return (
    <React.Fragment>
      <div id="impresion-documentos">
        <div className="cabecera">
          <h2>Guardar Documentos</h2>
        </div>
        <div className="pdf-content--container">{generatePdf()}</div>

        <PDFDownloadLink
          className="boton-descarga"
          document={generatePdf()}
          fileName="documentoPrueba.pdf"
        >
          {({ blob, url, loading, error }) =>
            loading ? "Generando PDF..." : "Descargar PDF"
          }
        </PDFDownloadLink>
      </div>
      <Toaster />
      {width < 550 ? <MobileAsesoradosMenu /> : null}
    </React.Fragment>
  );
}
