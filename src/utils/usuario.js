const STORAGE_KEY = 'usuario';
const TOKEN_KEY = 'token';

export function guardarUsuario(usuario) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(usuario));
}

export function obtenerUsuario() {
    const usuario = localStorage.getItem(STORAGE_KEY);
    if (usuario) {
        try {
            return JSON.parse(usuario);
        } catch (error) {
            console.error('Error parsing usuario from localStorage:', error);
        }
    }
    return null;
}

// Guarda el token JWT que entrega el backend
export function guardarToken(token) {
    localStorage.setItem(TOKEN_KEY, token);
}

// Devuelve el token guardado (o null)
export function obtenerToken() {
    return localStorage.getItem(TOKEN_KEY);
}

// Cerrar sesión: borra el usuario y el token
export function eliminarUsuario() {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(TOKEN_KEY);
}