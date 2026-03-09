"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
    const { isAuthenticated, isLoading } = useAuth();
    const router = useRouter();
    const pathname = usePathname();
    const [isChecking, setIsChecking] = useState(true);

    useEffect(() => {
        if (!isLoading) {
            if (!isAuthenticated && pathname !== "/admin/login") {
                router.replace("/admin/login");
            } else {
                setIsChecking(false);
            }
        }
    }, [isAuthenticated, isLoading, router, pathname]);

    if (isLoading || (isChecking && pathname !== "/admin/login")) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#fcfaf7]">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-black border-t-transparent rounded-full animate-spin"></div>
                    <p className="font-black uppercase text-xs tracking-widest text-gray-400">Authenticating Section...</p>
                </div>
            </div>
        );
    }

    return <>{children}</>;
}
