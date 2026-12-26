export const getToken = () => localStorage.getItem("token");

export const saveToken = (token) => localStorage.setItem("token", token);

export const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
};

// cita podatke iz JWT tokena (samo za prikaz, prava proverava backend)
export const getLoggedUser = () => {
    const token = getToken();
    if (!token) return null;

    try {
        const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
        const user = JSON.parse(atob(payload));
        return user.exp * 1000 > Date.now() ? user : null;
    } catch {
        return null;
    }
};

export const isAdmin = (user) => !!user?.roles?.includes("Admin");