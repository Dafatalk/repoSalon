import { getAuth } from "firebase/auth";


export const getActualEmail = async (): Promise<string | undefined> => {
    const auth = getAuth();
    const currentUserEmail = auth.currentUser?.email
    if (!currentUserEmail) return undefined
    return currentUserEmail;
};

export const isUserAdmin = (): boolean => {
    const auth = getAuth();
    const currentUserEmail = auth.currentUser?.email;
    if (!currentUserEmail) return false;

    if (currentUserEmail === "admin@gmail.com") {
        return true;
    }
    return false;
}

