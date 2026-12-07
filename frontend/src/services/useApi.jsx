
import {
    useState,
    useEffect,
    createContext,
    useContext
} from 'react';

export const ApiContext = createContext();

export function ApiProvider({ children }) {
    const urlBase = 'http://localhost:3000/api';

    const [authorization, setAuthorization] = useState(
        () => sessionStorage.getItem('authorization') || ''
    );

    useEffect(() => {
        if (authorization) {
            sessionStorage.setItem(
                'authorization',
                authorization
            );
        } else {
            sessionStorage.removeItem('authorization');
        }
    }, [authorization]);

    async function request(url, options = {}) {
        const headers = {
            'Accept': 'application/json'
        };

        if (options.body) {
            headers['Content-Type'] = 'application/json';
            options.body = JSON.stringify(options.body);
        }

        if (authorization) {
            headers['Authorization'] = authorization;
        }

        const response = await fetch(urlBase + url, {
            ...options,
            headers
        });

        const data = await response.json();

        if (!response.ok || data?.error) {
            throw new Error(
                data?.error || 'Error en la petición'
            );
        }

        return data;
    }

    async function getJson(url) {
        return await request(url, { method: 'GET' });
    }

    async function postJson(url, body) {
        return await request(url, {
            method: 'POST',
            body
        });
    }

    async function putJson(url, body) {
        return await request(url, {
            method: 'PUT',
            body
        });
    }

    async function patchJson(url, body) {
        return await request(url, {
            method: 'PATCH',
            body
        });
    }

    async function deleteJson(url) {
        return await request(url, {
            method: 'DELETE'
        });
    }

    return (
        <ApiContext.Provider value={{
            authorization,
            setAuthorization,
            getJson,
            postJson,
            putJson,
            patchJson,
            deleteJson
        }}>
            {children}
        </ApiContext.Provider>
    );
}

export default function useApi() {
    return useContext(ApiContext);
}
