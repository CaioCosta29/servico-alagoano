import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { cor } from '@/design-system/tokens';
import { SessaoProvider } from '@/features/autenticacao/SessaoContext';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <SessaoProvider>
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: cor.areia },
          }}
        />
      </SessaoProvider>
      <StatusBar style="dark" />
    </SafeAreaProvider>
  );
}
