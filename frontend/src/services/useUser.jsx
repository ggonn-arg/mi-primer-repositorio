
import useApi from './useApi.jsx';

export default function useUser() {
    const {
        getJson,
        postJson,
        patchJson,
        deleteJson
    } = useApi();

    async function getUsers() {
        return await getJson('/users');
    }

    async function createUser(user) {
        return await postJson('/users', user);
    }

    async function updateUser(username, user) {
        return await patchJson(
            `/users/${encodeURIComponent(username)}`, user
        );
    }

    async function deleteUser(username) {
        return await deleteJson(
            `/users/${encodeURIComponent(username)}`
        );
    }

    return {
        getUsers,
        createUser,
        updateUser,
        deleteUser
    };
}
