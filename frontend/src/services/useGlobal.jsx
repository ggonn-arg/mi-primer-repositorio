
import {
    createContext,
    useContext,
    useState,
    useEffect
} from 'react';

export const GlobalContext = createContext();

export function GlobalProvider({ children }) {
    const [username, setUsername] = useState(
        () => sessionStorage.getItem('username')
    );

    const [role, setRole] = useState(
        () => sessionStorage.getItem('role')
    );

    useEffect(() => {
        if (username) {
            sessionStorage.setItem('username', username);
        } else {
            sessionStorage.removeItem('username');
        }
    }, [username]);

    useEffect(() => {
        if (role) {
            sessionStorage.setItem('role', role);
        } else {
            sessionStorage.removeItem('role');
        }
    }, [role]);

    return (
        <GlobalContext.Provider
            value={{
                username,
                setUsername,
                role,
                setRole
            }}
        >
            {children}
        </GlobalContext.Provider>
    );
}

export default function useGlobal() {
    return useContext(GlobalContext);
}
