import { useEffect } from "react";
import { useLocation } from "react-router";
import { Footer } from "../organisms/Footer";
import { Header } from "../organisms/Header";
import { registrarVisita } from "../../api/estadisticas";

//El children es para pasar elementos hijos dentro del componente Layout.
export function Layout({ children }) {
    const location = useLocation();

    // Cada vez que cambia la página, registramos una visita en el backend
    useEffect(() => {
        registrarVisita(location.pathname);
    }, [location.pathname]);

    return (
        <>
            {/* Cabecera de la página */}
            <Header/>
            <main>
                {/* Aquí children tendrán el contenido de la página */}
                {children}
            </main>
            {/* Pie de página */}
            <Footer/>
        </>
    )
}
