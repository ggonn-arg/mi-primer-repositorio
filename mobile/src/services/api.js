
import Constants from 'expo-constants';

function getApiUrl() {

    const hostUri = Constants.expoConfig?.hostUri;

    if (hostUri) {
        const ip = hostUri.split(':')[0];

        return `http://${ip}:3000/api`;
    }

    return 'http://192.168.1.37:3000/api';
}

const API_URL = getApiUrl();

export async function request(
    endpoint,
    method = 'GET',
    body = null,
    token = null
) {
    const headers = {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
    };

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    const options = {
        method,
        headers
    };

    if (body !== null) {
        options.body = JSON.stringify(body);
    }

    const response = await fetch(
        API_URL + endpoint,
        options
    );

    const data = await response.json();

    if (!response.ok || data?.error) {
        throw new Error(
            data?.error || 'Error en la petición'
        );
    }

    return data;
}
