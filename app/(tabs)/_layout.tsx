import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useAuth } from '@/hooks/useAuth';
import { useAuthActions } from '@/hooks/useAuthActions';
import { Tabs, Redirect } from 'expo-router';
import { View, ActivityIndicator, TouchableOpacity } from 'react-native';

export default function TabsLayout() {

    const { user, loading } = useAuth();
    const { logout } = useAuthActions();

    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" color="#4F46E5" />
            </View>
        );
    }
    if (!user) {
        return <Redirect href="/(auth)/login" />;
    }

    return (
        <Tabs screenOptions={{ headerRight: () => (
            <TouchableOpacity>
                <Ionicons name="log-out-outline" size={24} color="black" onPress={logout} />
            </TouchableOpacity>
        )}}>
            <Tabs.Screen name="index" options={{
                title: "Inicio",
                tabBarIcon: ({ color, size }) => <Ionicons name="home" size={size} color={color} />
            }}
            />
            <Tabs.Screen name="goals" options={{
                title: "Metas",
                tabBarIcon: ({ color, size }) => <MaterialCommunityIcons name="target" size={size} color={color} />
            }}
            />
            <Tabs.Screen name="expenses" options={{
                title: "Gastos",
                tabBarIcon: ({ color, size }) => <MaterialCommunityIcons name="currency-usd" size={size} color={color} />
            }} />
            <Tabs.Screen name="reports" options={{
                title: "Reportes",
                tabBarIcon: ({ color, size }) => <MaterialCommunityIcons name="chart-bar" size={size} color={color} />
            }} />
        </Tabs>
    );
}