'use client'
import {useEffect, useState} from "react";
import {usePathname, useRouter} from "next/navigation";
import {getLoggedUser, isAdmin} from "@/core/auth";

const publicPages = ["/login", "/register"];
const adminPages = ["/user", "/category/create", "/restaurant/create"];

export default function AuthGuard({children}) {
    const pathname = usePathname();
    const router = useRouter();
    const [allowedPath, setAllowedPath] = useState(null);

    useEffect(() => {
        const user = getLoggedUser();

        if (!publicPages.includes(pathname) && !user) {
            router.replace("/login");
        } else if (adminPages.some((p) => pathname.startsWith(p)) && !isAdmin(user)) {
            router.replace("/profile");
        } else {
            setAllowedPath(pathname);
        }
    }, [pathname, router]);

    return allowedPath === pathname ? children : null;
}
