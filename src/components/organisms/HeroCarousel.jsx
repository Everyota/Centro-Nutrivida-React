import { useEffect, useState } from "react";
import { Link } from "react-router";

// Cada objeto es una "diapositiva" del carrusel.
// Las imágenes están en la carpeta public/img
const diapositivas = [
    {
        titulo: "Tu mejor versión empieza hoy",
        texto: "Planes de alimentación personalizados y un seguimiento cercano para que logres tus objetivos.",
        imagen: "/img/100.png",
        boton: "Ver servicios",
        enlace: "#servicios",
    },
    {
        titulo: "Atención online y presencial",
        texto: "Agenda tu consulta desde donde estés y conversa con nuestras nutricionistas.",
        imagen: "/img/6.png",
        boton: "Reservar hora",
        enlace: "#servicios",
    },
    {
        titulo: "Mide tu avance de verdad",
        texto: "Controles de peso y composición corporal para ver cómo progresas mes a mes.",
        imagen: "/img/11.png",
        boton: "Crear mi cuenta",
        enlace: "/registro",
    },
    {
        titulo: "Talleres de cocina saludable",
        texto: "Aprende a preparar comidas ricas, simples y nutritivas en familia.",
        imagen: "/img/15.png",
        boton: "Contáctanos",
        enlace: "/contacto",
    },
];

const TIEMPO_POR_DIAPOSITIVA = 5000; // 5 segundos

export function HeroCarousel() {
    // Guarda cuál diapositiva se está mostrando (0, 1, 2 o 3)
    const [actual, setActual] = useState(0);
    // Si el mouse está encima, pausamos el carrusel
    const [pausado, setPausado] = useState(false);

    const siguiente = () => setActual((a) => (a + 1) % diapositivas.length);
    const anterior = () => setActual((a) => (a - 1 + diapositivas.length) % diapositivas.length);

    // Cada 5 segundos avanzamos a la siguiente diapositiva
    useEffect(() => {
        if (pausado) return;
        const intervalo = setInterval(siguiente, TIEMPO_POR_DIAPOSITIVA);
        // Al salir de la página o pausar, detenemos el intervalo
        return () => clearInterval(intervalo);
    }, [pausado, actual]);

    return (
        <section
            id="inicio"
            className="hero-carrusel carousel slide"
            aria-label="Destacados de Nutrivida"
            onMouseEnter={() => setPausado(true)}
            onMouseLeave={() => setPausado(false)}
        >
            {/* Puntitos de abajo para elegir diapositiva */}
            <div className="carousel-indicators">
                {diapositivas.map((d, i) => (
                    <button
                        key={d.titulo}
                        type="button"
                        className={i === actual ? "active" : ""}
                        aria-label={`Ir a la diapositiva ${i + 1}`}
                        aria-current={i === actual}
                        onClick={() => setActual(i)}
                    ></button>
                ))}
            </div>

            <div className="carousel-inner">
                {diapositivas.map((d, i) => (
                    <div key={d.titulo} className={`carousel-item ${i === actual ? "active" : ""}`}>
                        <div className="container">
                            <div className="row align-items-center min-vh-hero py-5">
                                <div className="col-lg-6 text-center text-lg-start hero-texto">
                                    <span className="badge rounded-pill hero-etiqueta mb-3">
                                        <i className="bi bi-heart-pulse me-1"></i>Centro Nutrivida
                                    </span>
                                    <h1 className="display-5 fw-bold mb-3">{d.titulo}</h1>
                                    <p className="lead mb-4">{d.texto}</p>
                                    {
                                        /* Los links con # son dentro de la misma página, los demás usan React Router */
                                        d.enlace.startsWith("#")
                                            ? <a href={d.enlace} className="boton">{d.boton} <i className="bi bi-arrow-right ms-1"></i></a>
                                            : <Link to={d.enlace} className="boton">{d.boton} <i className="bi bi-arrow-right ms-1"></i></Link>
                                    }
                                </div>
                                <div className="col-lg-6 text-center mt-4 mt-lg-0">
                                    <img src={d.imagen} alt="" className="img-fluid hero-imagen" />
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Flechas para avanzar o retroceder */}
            <button className="carousel-control-prev" type="button" onClick={anterior} aria-label="Anterior">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            </button>
            <button className="carousel-control-next" type="button" onClick={siguiente} aria-label="Siguiente">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
            </button>
        </section>
    );
}
