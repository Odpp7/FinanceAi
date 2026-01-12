import * as WebBrowser from 'expo-web-browser';
import * as Google from 'expo-auth-session/providers/google';
import { GoogleAuthProvider, signInWithCredential } from 'firebase/auth';
import { auth } from '@/firebase/auth';

WebBrowser.maybeCompleteAuthSession();

export const useGoogleAuth = () => {
  const [request, response, promptAsync] = Google.useAuthRequest({
    clientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID,
    responseType: 'id_token',
  });

  const signInWithGoogle = async () => {
    const result = await promptAsync();

    if (result.type !== 'success') {
      throw new Error('Google sign in cancelado');
    }

    const { id_token } = result.params;

    const credential = GoogleAuthProvider.credential(id_token);
    return await signInWithCredential(auth, credential);
  };

  return { signInWithGoogle, request };
};
