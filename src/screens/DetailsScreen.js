import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Linking,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  calcularDistanciaKm,
  formatarDistancia,
  formatarCoordenada,
} from '../utils/geoUtils';

export default function DetailsScreen({ route, navigation, localizacaoAtual }) {
  const { checkIn } = route.params;

  const distanciaKm = localizacaoAtual
    ? calcularDistanciaKm(
        localizacaoAtual.latitude,
        localizacaoAtual.longitude,
        checkIn.latitude,
        checkIn.longitude
      )
    : null;

  const abrirNoMapa = () => {
    const url = `https://www.google.com/maps/search/?api=1&query=${checkIn.latitude},${checkIn.longitude}`;
    Linking.openURL(url).catch(() => {});
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      <View style={styles.card}>
        <View style={styles.headerRow}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{checkIn.categoria}</Text>
          </View>
          <Text style={styles.dataText}>{checkIn.dataHora}</Text>
        </View>

        <Text style={styles.titulo}>{checkIn.titulo}</Text>
        <Text style={styles.endereco}>{checkIn.endereco}</Text>

        <View style={styles.divisor} />

        <Text style={styles.secaoLabel}>OBSERVAÇÕES DO REGISTRO</Text>
        <Text style={styles.observacao}>{checkIn.observacao}</Text>
      </View>

      <View style={styles.cardDistancia}>
        <View style={styles.distanciaHeader}>
          <Ionicons name="compass" size={24} color="#1E3A8A" />
          <Text style={styles.distanciaTitulo}>
            Distância da sua Posição Atual
          </Text>
        </View>

        <Text style={styles.distanciaValor}>
          {formatarDistancia(distanciaKm)}
        </Text>
        <Text style={styles.distanciaHint}>
          Calculada em linha reta (Haversine) entre o GPS atual do aparelho e
          as coordenadas salvas neste check-in.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.secaoLabel}>DADOS GEOGRÁFICOS SALVOS</Text>
        <View style={styles.linhaInfo}>
          <Text style={styles.chave}>Latitude:</Text>
          <Text style={styles.valor}>
            {formatarCoordenada(checkIn.latitude)}
          </Text>
        </View>
        <View style={styles.linhaInfo}>
          <Text style={styles.chave}>Longitude:</Text>
          <Text style={styles.valor}>
            {formatarCoordenada(checkIn.longitude)}
          </Text>
        </View>
      </View>

      <TouchableOpacity style={styles.btnMapa} onPress={abrirNoMapa}>
        <Ionicons name="map" size={18} color="#FFFFFF" />
        <Text style={styles.btnMapaText}>Visualizar Coordenadas no Mapa</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.btnVoltar}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.btnVoltarText}>Voltar para o Histórico</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  badge: {
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 16,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1E40AF',
  },
  dataText: {
    fontSize: 12,
    color: '#6B7280',
  },
  titulo: {
    fontSize: 22,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 6,
  },
  endereco: {
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 20,
  },
  divisor: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 14,
  },
  secaoLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#6B7280',
    marginBottom: 6,
    letterSpacing: 0.5,
  },
  observacao: {
    fontSize: 14,
    color: '#1F2937',
    lineHeight: 20,
  },
  cardDistancia: {
    backgroundColor: '#EFF6FF',
    borderRadius: 16,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#BFDBFE',
    alignItems: 'center',
  },
  distanciaHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  distanciaTitulo: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1E3A8A',
  },
  distanciaValor: {
    fontSize: 30,
    fontWeight: '800',
    color: '#1D4ED8',
    marginVertical: 4,
  },
  distanciaHint: {
    fontSize: 12,
    color: '#3B82F6',
    textAlign: 'center',
    lineHeight: 17,
  },
  linhaInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  chave: {
    fontSize: 14,
    color: '#4B5563',
  },
  valor: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
  },
  btnMapa: {
    backgroundColor: '#2563EB',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
    marginBottom: 10,
  },
  btnMapaText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  btnVoltar: {
    backgroundColor: '#E5E7EB',
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 12,
  },
  btnVoltarText: {
    color: '#374151',
    fontSize: 14,
    fontWeight: '700',
  },
});