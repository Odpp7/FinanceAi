import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    updateProfile,
    signOut,
} from "firebase/auth";
import { auth } from "../firebase/auth";

export const useAuthActions = () => {
    const register = async ( email: string, password: string,name: string) => {
        const userCredential = await createUserWithEmailAndPassword(auth,email, password);
        await updateProfile(userCredential.user, {displayName: name,});
        return userCredential;
    };

    const login = async (email: string, password: string) => {
        return signInWithEmailAndPassword(auth, email, password);
    };

    const logout = async () => {
        return signOut(auth);
    };

    return { register, login, logout };
};
