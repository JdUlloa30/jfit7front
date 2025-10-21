/* eslint-disable react-hooks/exhaustive-deps */
import React from "react";
import { useNavigate } from "react-router-dom";
import Prods from "../../assets/jsons/products.json";
import Categorias from "../../assets/jsons/categorias.json";
import Sarms1 from "../../assets/imgs/sarms1.png";
import Sarms2 from "../../assets/imgs/sarms2.png";
import Regreso from "../../assets/imgs/regreso.png";
import Proteina1 from "../../assets/imgs/proteina1.png";
import MobileTiendaMenu from "../../components/Menus/MobileTiendaMenu";
import "../../scss/Tienda/allProducts.scss";

export default function AllProducts() {
  const [width, setWidth] = React.useState(window.innerWidth);
  React.useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth);
    };
    window.addEventListener("resize", handleResize);
  }, []);
  const Productos = Prods.map((producto) => {
    return {
      id: producto.id,
      categoria: producto.categoria,
      nombre: producto.nombre,
      descripcion: producto.descripcion.substring(0, 50),
      precio: producto.precio,
      precioOferta: producto.precioOferta,
      fecha: producto.fecha,
      img:
        producto.nombre === "Science Sarms 1"
          ? Sarms1
          : producto.nombre === "Science Sarms 2"
          ? Sarms2
          : Proteina1,
    };
  });
  const ProductosUsar = Productos.sort((a, b) => {
    return new Date(a.fecha) - new Date(b.fecha);
  });
  const cargarProductos = () => {
    setProducts(ProductosUsar);
  };
  const navigate = useNavigate();
  const [products, setProducts] = React.useState(ProductosUsar);
  const [variableOrdenar, setVariableOrdenar] = React.useState("fecha");
  const [variableCategoria, setVariableCategoria] = React.useState("0");
  const [variableBusqueda, setVariableBusqueda] = React.useState("");
  React.useEffect(() => {
    cargarProductos();
  }, []);
  React.useEffect(() => {
    let auxProds = [...ProductosUsar];
    if (variableCategoria !== "0") {
      auxProds = auxProds.filter((producto) => {
        return producto.categoria === variableCategoria;
      });
    }
    if (variableBusqueda !== "") {
      auxProds = auxProds.filter((producto) => {
        return producto.nombre
          .toLowerCase()
          .includes(variableBusqueda.toLowerCase());
      });
    }
    if (variableOrdenar === "fecha") {
      auxProds = auxProds.sort((a, b) => {
        return new Date(a.fecha) - new Date(b.fecha);
      });
    } else {
      auxProds = auxProds.sort((a, b) => {
        return a.precioOferta - b.precioOferta;
      });
    }
    setProducts(auxProds);
  }, [variableOrdenar, variableCategoria, variableBusqueda, ProductosUsar]);
  return (
    <React.Fragment>
      <div id="all-products">
        <div className="header--container">
          <div className="first-row">
            <img src={Regreso} alt="regreso" onClick={() => navigate("/tienda")} />
            <h3>Todos los Productos</h3>
          </div>
          <div className="second-row">
            <input
              className="search--input"
              type="text"
              placeholder="Busca Tus Productos Favoritos"
              value={variableBusqueda}
              onChange={(e) => {
                setVariableBusqueda(e.target.value);
              }}
            />
          </div>
        </div>
        <div className="filters--container">
          <div className="filter--box">
            <h4>Ordenen:</h4>
            <select
              name="ordenar"
              id="ordenar"
              value={variableOrdenar}
              onChange={(e) => {
                setVariableOrdenar(e.target.value);
              }}
            >
              <option value="fecha">Fecha</option>
              <option value="precio">Precio</option>
            </select>
          </div>
          <div className="filter--box">
            <h4>Categoria:</h4>
            <select
              name="ordenar"
              id="ordenar"
              value={variableCategoria}
              onChange={(e) => {
                setVariableCategoria(e.target.value);
              }}
            >
              <option value="0">Todas</option>
              {Categorias.map((categoria) => {
                return (
                  <option key={categoria.id} value={categoria.id}>
                    {categoria.nombre}
                  </option>
                );
              })}
            </select>
          </div>
        </div>
        <div
          className={`productos--container ${
            products.length === 0 ? "no-padding" : ""
          }`}
        >
          {products.length === 0 ? (
            <h3 className="no--productos">
              No hay productos que concuerden con la busqueda
            </h3>
          ) : (
            products.map((producto) => {
              return (
                <div className="producto-destacado-box" key={producto.id}>
                  <div
                    className="left"
                    onClick={() => navigate(`productos/${producto.id}`)}
                  >
                    <img
                      src={producto.img}
                      alt={`imagen producto ${producto.nombre}`}
                    />
                  </div>
                  <div className="rigth">
                    <h3>{producto.nombre}</h3>
                    <p>{producto.descripcion}</p>
                    <div className="last-row--container">
                      {producto.precio !== producto.precioOferta ? (
                        <>
                          <p className="precio--oferta">${producto.precioOferta}</p>
                          <p className="precio--normal">${producto.precio}</p>
                        </>
                      ) : (
                        <p className="precio--oferta">${producto.precio}</p>
                      )}
                      <button className="btn--comprar">
                        <i className="bi bi-cart-plus"></i>Comprar
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
      {width < 550 ? <MobileTiendaMenu /> : null}
    </React.Fragment>
  );
}
