import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

export default function TabsLayout() {
    return (
        <Tabs screenOptions={{ headerShown: false }}>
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