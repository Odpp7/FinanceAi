import { Link, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { LoginStyles } from '../../styles/loginStyle';
import { useAuthActions } from '@/hooks/useAuthActions';
import { useGoogleAuth } from '@/hooks/useGoogleAuth';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';


export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuthActions();
  const { signInWithGoogle, request } = useGoogleAuth();
  const router = useRouter();

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Por favor, completa todos los campos.');
      return;
    }

    try {
      const result = await login(email, password);
      if (result.user) {
        router.replace('/(tabs)');
      } else {
        Alert.alert('Error', 'Credenciales inválidas.');
      }
    } catch (error: any) {
      Alert.alert('Error', 'Ocurrió un error al iniciar sesión.');  
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await signInWithGoogle();
      router.replace('/(tabs)');
    } catch (error) {
      Alert.alert('Error', 'Ocurrió un error al iniciar sesión con Google.');
    }
  };

  return (
    <SafeAreaView style={LoginStyles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={LoginStyles.flex}
      >
        <ScrollView
          contentContainerStyle={LoginStyles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header */}
          <View style={LoginStyles.header}>
            <View style={LoginStyles.logoContainer}>
              <Text style={LoginStyles.logoIcon}>💰</Text>
            </View>
            <Text style={LoginStyles.title}>FinanceAI</Text>
            <Text style={LoginStyles.subtitle}>Bienvenido de nuevo</Text>
          </View>

          {/* Formulario */}
          <View style={LoginStyles.formCard}>
            {/* Email */}
            <View style={LoginStyles.inputWrapper}>
              <Text style={LoginStyles.label}>Correo electrónico</Text>
              <TextInput
                style={LoginStyles.input}
                placeholder="tu@email.com"
                placeholderTextColor="#9CA3AF"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            {/* Contraseña */}
            <View style={LoginStyles.inputWrapper}>
              <Text style={LoginStyles.label}>Contraseña</Text>
              <TextInput
                style={LoginStyles.input}
                placeholder="••••••••"
                placeholderTextColor="#9CA3AF"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
            </View>

            {/* Botón Login */}
            <TouchableOpacity
              style={LoginStyles.loginButton}
              onPress={handleLogin}
            >
              <Text style={LoginStyles.loginButtonText}>Iniciar Sesión</Text>
            </TouchableOpacity>

            {/* Divider */}
            <View style={LoginStyles.divider}>
              <View style={LoginStyles.line} />
              <Text style={LoginStyles.dividerText}>o</Text>
              <View style={LoginStyles.line} />
            </View>

            {/* Botón Google */}
            <TouchableOpacity
              style={LoginStyles.googleButton}
              onPress={handleGoogleLogin}
            >
              <Text style={LoginStyles.googleIcon}>G</Text>
              <Text style={LoginStyles.googleText}>
                Continuar con Google
              </Text>
            </TouchableOpacity>

            {/* Link a Registro */}
            <View style={LoginStyles.footer}>
              <Text style={LoginStyles.footerText}>¿No tienes cuenta? </Text>
              <Link href="/(auth)/register" asChild>
                <TouchableOpacity>
                  <Text style={LoginStyles.link}>Regístrate</Text>
                </TouchableOpacity>
              </Link>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
