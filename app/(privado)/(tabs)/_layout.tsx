import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';

import { alvoToque, cor, espaco, tipografia } from '@/design-system/tokens';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: cor.petroleo,
        tabBarInactiveTintColor: cor.cinza,
        tabBarStyle: {
          backgroundColor: cor.painel,
          borderTopColor: cor.bordaCampo,
        },
        tabBarItemStyle: {
          minHeight: alvoToque,
        },
        tabBarLabelStyle: {
          ...tipografia.apoio,
          fontWeight: '600',
        },
        sceneStyle: { backgroundColor: cor.areia },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Início',
          tabBarIcon: ({ color }) => <Ionicons name="home-outline" size={espaco.x6} color={color as string} />,
        }}
      />
      <Tabs.Screen
        name="solicitacoes"
        options={{
          title: 'Solicitações',
          tabBarIcon: ({ color }) => (
            <Ionicons name="document-text-outline" size={espaco.x6} color={color as string} />
          ),
        }}
      />
      <Tabs.Screen
        name="perfil"
        options={{
          title: 'Perfil',
          tabBarIcon: ({ color }) => (
            <Ionicons name="person-outline" size={espaco.x6} color={color as string} />
          ),
        }}
      />
    </Tabs>
  );
}
