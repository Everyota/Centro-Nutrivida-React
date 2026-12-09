import { useEffect, useRef, useState } from "react";

// Envuelve cualquier contenido y lo hace "aparecer" con una animación
// cuando el usuario hace scroll y llega hasta él.
// retraso: milisegundos de espera (sirve para que las tarjetas aparezcan una tras otra)
export function Aparecer({ children, retraso = 0, className = "" }) {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        // Si el navegador (o los tests) no soportan IntersectionObserver, lo mostramos altiro
        if (!("IntersectionObserver" in window)) {
            setVisible(true);
            return;
        }
        // El "observador" avisa cuando el elemento entra en la pantalla
        const observador = new IntersectionObserver(([entrada]) => {
            if (entrada.isIntersecting) {
                setVisible(true);
                observador.disconnect(); // Solo animamos una vez
            }
        }, { threshold: 0.15 });

        observador.observe(ref.current);
        return () => observador.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            className={`aparecer ${visible ? "visible" : ""} ${className}`}
            style={{ transitionDelay: `${retraso}ms` }}
        >
            {children}
        </div>
    );
}
