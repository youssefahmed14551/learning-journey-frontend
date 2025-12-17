export const setAuthUser = (data) => {
    if (!data) return;
    localStorage.setItem("user", JSON.stringify(data));
};

export const getAuthUser = () => {
    const userData = localStorage.getItem("user");
    if (userData) {
        try {
            return JSON.parse(userData);
        } catch (error) {
            console.error("Error parsing user data from storage", error);
            return null;
        }
    }
    return null;
};

export const removeAuthUser = () => {
    localStorage.removeItem("user");
};
