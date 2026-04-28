/* Layout de las rutas para los chats */
import { Stack } from 'expo-router';

export default function AppLayout() {
    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="chats/index" />
            <Stack.Screen name="chats/[id]" />
            <Stack.Screen name="profile" />
        </Stack>
    );
}