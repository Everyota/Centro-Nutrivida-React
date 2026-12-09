import { useEffect } from "react";
import { useLocation } from "react-router";
import { CategoriesContainer } from "../../containers/CategoriesContainer";
import { HeroCarousel } from "../organisms/HeroCarousel";
import { Aparecer } from "../atoms/Aparecer";
import { Layout } from "../templates/Layout";

// Datos de las tarjetas de "¿Por qué Nutrivida?"
const beneficios = [
    { icono: "bi-person-heart", titulo: "Atención personalizada", texto: "Un plan hecho a tu medida, según tus gustos, horarios y objetivos." },
    { icono: "bi-graph-up-arrow", titulo: "Seguimiento de tu avance", texto: "Registra tu peso y revisa tu progreso desde tu perfil." },
    { icono: "bi-laptop", titulo: "Online o presencial", texto: "Elige cómo atenderte: en nuestra clínica o por videollamada." },
    { icono: "bi-award", titulo: "Profesionales expertas", texto: "Nutricionistas con experiencia en distintas áreas de la salud." },
];

// Números que se muestran en la franja verde
const cifras = [
    { numero: "+1.200", texto: "pacientes atendidos" },
    { numero: "98%", texto: "recomienda Nutrivida" },
    { numero: "6", texto: "nutricionistas" },
    { numero: "+5", texto: "años de experiencia" },
];

// ID del video de YouTube (lo que va después de "watch?v=" en el link del video)
const VIDEO_ID = "z9ov3C7XM3o";

export function HomePage() {
    const location = useLocation();

    // Si llegamos con un link tipo "/#servicios", bajamos hasta esa sección
    useEffect(() => {
        if (location.hash) {
            const seccion = document.querySelector(location.hash);
            if (seccion) seccion.scrollIntoView({ behavior: "smooth" });
        }
    }, [location]);

    return (
        <Layout>
            {/* 1. Carrusel principal */}
            <HeroCarousel />

            {/* 2. Franja con cifras */}
            <section className="franja-cifras py-4">
                <div className="container">
                    <div className="row text-center text-white g-3">
                        {cifras.map((c, i) => (
                            <div key={c.texto} className="col-6 col-md-3">
                                <Aparecer retraso={i * 120}>
                                    <p className="cifra-numero mb-0">{c.numero}</p>
                                    <p className="mb-0">{c.texto}</p>
                                </Aparecer>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 3. Servicios (categorías que vienen del backend) */}
            <section id="servicios" className="seccion contenedor">
                <Aparecer className="text-center">
                    <h2>Nuestros servicios</h2>
                    <p className="text-muted">Tenemos atenciones según tus necesidades</p>
                </Aparecer>
                <Aparecer retraso={150}>
                    <div id="grilla-productos" className="grilla-productos">
                        <CategoriesContainer />
                    </div>
                </Aparecer>
            </section>

            {/* 4. ¿Por qué Nutrivida? */}
            <section className="seccion seccion-gris">
                <div className="container">
                    <Aparecer className="text-center mb-4">
                        <h2>¿Por qué elegir Nutrivida?</h2>
                        <p className="text-muted">Te acompañamos en cada paso de tu tratamiento</p>
                    </Aparecer>
                    <div className="row g-4">
                        {beneficios.map((b, i) => (
                            <div key={b.titulo} className="col-sm-6 col-lg-3">
                                <Aparecer retraso={i * 150} className="h-100">
                                    <div className="tarjeta-beneficio h-100 text-center p-4">
                                        <div className="icono-circulo mb-3">
                                            <i className={`bi ${b.icono}`}></i>
                                        </div>
                                        <h3 className="h5 fw-semibold">{b.titulo}</h3>
                                        <p className="mb-0 text-muted">{b.texto}</p>
                                    </div>
                                </Aparecer>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 5. Video */}
            <section className="seccion">
                <div className="container">
                    <div className="row align-items-center g-4">
                        <div className="col-lg-5">
                            <Aparecer>
                                <h2>Conoce cómo trabajamos</h2>
                                <p className="text-muted">
                                    Mira este video con consejos para comenzar una alimentación más saludable.
                                </p>
                            </Aparecer>
                        </div>
                        <div className="col-lg-7">
                            <Aparecer retraso={150}>
                                <div className="ratio ratio-16x9 video-redondeado">
                                    <iframe
                                        src={`https://www.youtube.com/embed/${VIDEO_ID}`}
                                        title="Video de alimentación saludable"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                    ></iframe>
                                </div>
                            </Aparecer>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    )
}
