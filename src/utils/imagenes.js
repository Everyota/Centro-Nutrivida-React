
export function leerImagenDesdeBackend(urlImagen) {
    const backendBaseUrl = import.meta.env.VITE_API_URL?.replace('/api/v1', '');
    if (urlImagen.includes('http://localhost:3000') && !backendBaseUrl.includes('http://localhost:3000')) {
        // Si la URL de la imagen apunta a localhost:3000 y el backend no está en localhost:3000
        // entonces reemplazamos la parte de localhost:3000 con la URL base del backend
        return urlImagen.replace('http://localhost:3000', backendBaseUrl);
    }
    return urlImagen;
}
