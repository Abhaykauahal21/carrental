"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export interface AdminUser {
    _id: string;
    username: string;
    email: string;
}

export function useAuth() {
    const [user, setUser] = useState<AdminUser | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [token, setToken] = useState<string | null>(null);
    const router = useRouter();

    useEffect(() => {
        const storedToken = localStorage.getItem("adminToken");
        const storedUser = localStorage.getItem("adminUser");

        if (storedToken && storedUser) {
            setToken(storedToken);
            setUser(JSON.parse(storedUser));
        }
        setIsLoading(false);
    }, []);

    const login = (userData: AdminUser, authToken: string) => {
        localStorage.setItem("adminToken", authToken);
        localStorage.setItem("adminUser", JSON.stringify(userData));
        setUser(userData);
        setToken(authToken);
        router.push("/admin");
    };

    const logout = () => {
        localStorage.removeItem("adminToken");
        localStorage.removeItem("adminUser");
        setUser(null);
        setToken(null);
        router.push("/admin/login");
    };

    return { user, token, isLoading, login, logout, isAuthenticated: !!token };
}
