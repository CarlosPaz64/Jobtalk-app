/* Contexto de autenticación */
/* Aquí se gestionará el estado de autenticación de los usuarios */
import React, {
    createContext,
    // useCallback se utiliza para memorizar las funciones de login y logout, evitando recrearlas en cada renderizado
    useCallback,
    useContext,
    useEffect,
    useState,
} from 'react';
// Importamos el almacenamiento seguro para gestionar los tokens de autenticación
import { SecureStorage } from '../../infrastructure/storage/secure.storage';
import { CONFIG } from '../../../constants/config';
import { socketClient } from '../../infrastructure/socket/socket.client';
// El 'as SS' es una forma de renombrar la importación para evitar conflictos de nombres o para mejorar la legibilidad del código. En este caso, se renombra 'SecureStorage' a 'SS' para simplificar su uso en el código.
import { SecureStorage as SS } from '../../infrastructure/storage/secure.storage';

// Interfaz base que define el valor del contexto de autenticación, incluyendo el estado de autenticación, el estado de carga, el ID del usuario y las funciones de login y logout.
interface AuthContextValue {
    isAuthenticated: boolean;
    isLoading: boolean;
    userId: string | null;
    isAdmin: boolean;
    login: (role?: string) => Promise<void>;
    logout: () => Promise<void>;
}

// Constante de contexto de autenticación, inicialmente nula, que se utilizará para proporcionar el estado de autenticación a los componentes hijos.
const AuthContext = createContext<AuthContextValue | null>(null);

// Utilización del proveedor de autenticación para envolver la aplicación y proporcionar el estado de autenticación a los componentes hijos. Este componente gestiona el estado de autenticación, verifica la sesión activa al arrancar, y proporciona funciones de login y logout.
export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [userId, setUserId] = useState<string | null>(null);
    const [isAdmin, setIsAdmin] = useState(false);

    // Verificamos si hay sesión activa al arrancar
    useEffect(() => {
        // Función para verificar la sesión activa, obteniendo el token y el ID del usuario almacenados de forma segura. Si ambos existen, se establece el estado de autenticación como verdadero y se conecta al socket. Si no, se establece como falso. Finalmente, se marca que la carga ha terminado.
        const checkSession = async () => {
            try {
                // Intentamos obtener el token de acceso y el ID del usuario almacenados de forma segura
                const token = await SecureStorage.get(CONFIG.TOKEN_KEYS.ACCESS);
                const storedUserId = await SecureStorage.get('user_id');
                const role = await SecureStorage.get('user_role');
                setIsAdmin(role === 'admin');

                // En caso de que ambos existan, se establece el estado de autenticación como verdadero, se guarda el ID del usuario en el estado y se conecta al socket para recibir actualizaciones en tiempo real.
                if (token && storedUserId) {
                    setIsAuthenticated(true);
                    setUserId(storedUserId);
                    await socketClient.connect();
                }
                // Si no se encuentra un token o un ID de usuario, se establece el estado de autenticación como falso.
            } catch {
                setIsAuthenticated(false);
                // En caso de error, se establece el estado de autenticación como falso. Esto puede ocurrir si hay un problema al acceder al almacenamiento seguro o si los datos no son válidos.
            } finally {
                setIsLoading(false);
            }
        };

        checkSession();
    }, []);

    // Constante de función de login, que se memoriza utilizando useCallback para evitar recrearla en cada renderizado. Esta función intenta obtener el ID del usuario almacenado de forma segura, establece el estado de autenticación como verdadero, guarda el ID del usuario en el estado y conecta al socket para recibir actualizaciones en tiempo real.
    const login = useCallback(async (role?: string) => {
        const storedUserId = await SS.get('user_id');
        setUserId(storedUserId);
        setIsAuthenticated(true);
        setIsAdmin(role === 'admin');
        await socketClient.connect();
    }, []);

    // Constante de función de logout, que se memoriza utilizando useCallback para evitar recrearla en cada renderizado. Esta función borra los tokens de acceso y refresco, así como el ID del usuario del almacenamiento seguro, desconecta del socket, establece el estado de autenticación como falso y borra el ID del usuario del estado.
    const logout = useCallback(async () => {
        await SecureStorage.clear([
            CONFIG.TOKEN_KEYS.ACCESS,
            CONFIG.TOKEN_KEYS.REFRESH,
            'user_id',
        ]);
        socketClient.disconnect();
        setIsAuthenticated(false);
        setUserId(null);
    }, []);

    // Proporcionamos el estado de autenticación y las funciones de login y logout a los componentes hijos a través del contexto de autenticación.
    return (
        <AuthContext.Provider
            value={{ isAuthenticated, isLoading, userId, isAdmin, login, logout }}
        >
            {/* Proveedor de contexto de autenticación */}
            {children}
        </AuthContext.Provider>
    );
};

// Hook personalizado para acceder al contexto de autenticación. Este hook verifica que se esté utilizando dentro de un AuthProvider y devuelve el valor del contexto, que incluye el estado de autenticación, el estado de carga, el ID del usuario y las funciones de login y logout.
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth debe usarse dentro de AuthProvider');
    }
    return context;
};