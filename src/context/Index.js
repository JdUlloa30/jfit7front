import React from "react";
const GeneralContext = React.createContext();
function GeneralProvider(props) {
  const [preguntasYRespuestas, setPreguntasYRespuestas] = React.useState(new Map());
  const [membresia,setMembresia] = React.useState("");
  const [user, setUser] = React.useState(
    localStorage.getItem("jfit7-user")
      ? JSON.parse(localStorage.getItem("jfit7-user"))
      : {
          user: {
            nombre: "Jhon Doe",
            email: "email@example.com",
            password: "",
            telefono: "+593987654321",
            direccion: "No se y olvidé",
          },
        }
  );
  const [datosGym, setDatosGym] = React.useState({});
  const loadUser = () => {
    if (localStorage.getItem("jfit7-user")) {
      setUser(JSON.parse(localStorage.getItem("jfit7-user")));
      return true;
    } else {
      setUser({});
      return false;
    }
  };
  const saveUser = (user) => {
    localStorage.setItem("jfit7-user", JSON.stringify(user));
  };
  const logOut = () => {
    localStorage.removeItem("jfit7-user");
    setUser({});
  }
  return (
    <GeneralContext.Provider
      value={{
        preguntasYRespuestas,
        setPreguntasYRespuestas,
        user,
        setUser,
        loadUser,
        saveUser,
        datosGym,
        setDatosGym,
        logOut,
        membresia,
        setMembresia
      }}
    >
      {props.children}
    </GeneralContext.Provider>
  );
}
export { GeneralContext, GeneralProvider };
