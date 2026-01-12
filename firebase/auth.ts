import { initializeAuth } from "firebase/auth";
// @ts-ignore
import { getReactNativePersistence } from '@firebase/auth/dist/rn/index.js'; 
import AsyncStorage from "@react-native-async-storage/async-storage";
import { firebaseApp } from "./config";

export const auth = initializeAuth(firebaseApp, {
  persistence: getReactNativePersistence(AsyncStorage),
});
