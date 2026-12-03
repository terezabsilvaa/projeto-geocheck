import React, { useState } from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './src/screens/HomeScreen';
import HistoryScreen from './src/screens/HistoryScreen';
import DetailsScreen from './src/screens/DetailsScreen';

const Stack = createNativeStackNavigator();

const CHECKINS_INICIAIS = [
  {
    id: '1',
    titulo: 'Laboratório de Desenvolvimento Mobile',
    categoria: 'Estudo',
    observacao: 'Ponto de referência inicial para teste de distância GPS.',
    endereco: 'Av. Paulista, 1578 - Bela Vista, São Paulo - SP',
    latitude: -23.56141,
    longitude: -46.65588,
    dataHora: 'Exemplo inicial',
  },
  {
    id: '2',
    titulo: 'Parque Ibirapuera - Portão 3',
    categoria: 'Lazer',
    observacao: 'Registro de exemplo para cálculo de deslocamento.',
    endereco: 'Av. Pedro Álvares Cabral - Vila Mariana, São Paulo - SP',
    latitude: -23.58742,
    longitude: -46.65763,
    dataHora: 'Exemplo inicial',
  },
];

export default function App() {
  const [checkIns, setCheckIns] = useState(CHECKINS_INICIAIS);
  const [localizacaoAtual, setLocalizacaoAtual] = useState(null);

  const adicionarCheckIn = (novoCheckIn) => {
    setCheckIns((listaAnterior) => [novoCheckIn, ...listaAnterior]);
  };

  const removerCheckIn = (id) => {
    setCheckIns((listaAnterior) =>
      listaAnterior.filter((item) => item.id !== id)
    );
  };

  return (
    <NavigationContainer>
      <StatusBar barStyle="light-content" backgroundColor="#1E3A8A" />
      <Stack.Navigator
        initialRouteName="Inicio"
        screenOptions={{
          headerStyle: { backgroundColor: '#1E3A8A' },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: '700' },
        }}
      >
        <Stack.Screen name="Inicio" options={{ title: 'GeoCheck • GPS' }}>
          {(props) => (
            <HomeScreen
              {...props}
              checkIns={checkIns}
              onAddCheckIn={adicionarCheckIn}
              localizacaoAtual={localizacaoAtual}
              setLocalizacaoAtual={setLocalizacaoAtual}
            />
          )}
        </Stack.Screen>

        <Stack.Screen
          name="Historico"
          options={{ title: 'Meus Check-ins Salvos' }}
        >
          {(props) => (
            <HistoryScreen
              {...props}
              checkIns={checkIns}
              onDeleteCheckIn={removerCheckIn}
            />
          )}
        </Stack.Screen>

        <Stack.Screen
          name="Detalhes"
          options={{ title: 'Detalhes & Distância' }}
        >
          {(props) => (
            <DetailsScreen
              {...props}
              localizacaoAtual={localizacaoAtual}
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}