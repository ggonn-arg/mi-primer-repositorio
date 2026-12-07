
import useApi from './useApi.jsx';

export default function useLogin() {
    const { postJson, setAuthorization } = useApi();

    async function login(username, password) {
        const session = await postJson('/login', {
            username,
            password
        });

        setAuthorization(`Bearer ${session.authorizationToken}`);

        return session;
    }

    function logout() {
        setAuthorization('');
    }

    return { login, logout };
}
