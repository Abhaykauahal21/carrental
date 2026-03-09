const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
const SERVER_URL = API_URL.replace('/api', '');

export const resolveImageUrl = (path: string) => {
    if (!path) return '/images/cars/placeholder.jpg';
    if (path.startsWith('http') || path.startsWith('data:')) return path;
    const cleanPath = path.startsWith('/') ? path.slice(1) : path;
    return `${SERVER_URL}/${cleanPath}`;
};

export const apiFetch = async (endpoint: string, options: RequestInit = {}) => {
    const res = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...(options.headers || {}),
        },
    });

    if (!res.ok) {
        const error = await res.json().catch(() => ({}));
        throw new Error(error.message || 'Something went wrong');
    }

    return res.json();
};

export const adminApiFetch = async (endpoint: string, options: RequestInit = {}) => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('adminToken') : null;

    return apiFetch(endpoint, {
        ...options,
        headers: {
            'Authorization': token ? `Bearer ${token}` : '',
            ...(options.headers || {}),
        },
    });
};
