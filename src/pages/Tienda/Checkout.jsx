import React from "react";
import MobileTiendaMenu from "../../components/Menus/MobileTiendaMenu";

export default function Checkout() {
  const [width, setWidth] = React.useState(window.innerWidth);
  React.useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth);
    };
    window.addEventListener("resize", handleResize);
  }, []);
  return (
    <React.Fragment>
      <div>Checkout</div>
      {width < 550 ? <MobileTiendaMenu /> : null}
    </React.Fragment>
  );
}
