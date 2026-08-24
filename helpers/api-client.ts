import dotenv from 'dotenv';
dotenv.config();

const API_BASE = 'https://api.practicesoftwaretesting.com'; //URL API

export async function loginViaAPI(): Promise<string> {
    const response = await fetch(`${API_BASE}/users/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            email: process.env.USER_EMAIL,
            password: process.env.USER_PASSWORD,
        }),
    });

    if (!response.ok) {
        throw new Error(`Login fallido: ${response.status}`);
    }

    const data = await response.json();
    return data.access_token;
}

export async function searchProducts(query: string): Promise<any[]> {
    const response = await fetch(
        `${API_BASE}/products/search?q=${encodeURIComponent(query)}`
    );

    if (!response.ok) {
        throw new Error(`Error buscando productos: ${response.status}`);
    }

    const data = await response.json();
    return data.data;
}

export async function getProduct(id: string): Promise<any> {
    const response = await fetch(`${API_BASE}/products/${id}`);

    if (!response.ok) {
        throw new Error(`Error obteniendo producto: ${response.status}`);
    }

    return response.json();
}