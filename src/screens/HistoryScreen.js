import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import CheckInCard from '../components/CheckInCard';

const FILTROS = ['Todos', 'Estudo', 'Trabalho', 'Lazer', 'Viagem'];

export default function HistoryScreen({
  navigation,
  checkIns,
  onDeleteCheckIn,
}) {
  const [filtroAtivo, setFiltroAtivo] = useState('Todos');

  const checkInsFiltrados =
    filtroAtivo === 'Todos'
      ? checkIns
      : checkIns.filter((item) => item.categoria === filtroAtivo);

  return (
    <View style={styles.container}>
      <View style={styles.filtrosWrapper}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={FILTROS}
          keyExtractor={(item) => item}
          contentContainerStyle={styles.filtrosContainer}
          renderItem={({ item }) => {
            const ativo = filtroAtivo === item;
            return (
              <TouchableOpacity
                style={[styles.filtroChip, ativo && styles.filtroChipAtivo]}
                onPress={() => setFiltroAtivo(item)}
              >
                <Text
                  style={[
                    styles.filtroChipText,
                    ativo && styles.filtroChipTextAtivo,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            );
          }}
        />
      </View>

      <FlatList
        data={checkInsFiltrados}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listaContainer}
        ListEmptyComponent={
          <View style={styles.vazioBox}>
            <Ionicons name="location-outline" size={44} color="#9CA3AF" />
            <Text style={styles.vazioTitulo}>Nenhum check-in encontrado</Text>
            <Text style={styles.vazioSubtitulo}>
              Volte para a tela inicial para registrar sua localização atual.
            </Text>
            <TouchableOpacity
              style={styles.btnVoltar}
              onPress={() => navigation.goBack()}
            >
              <Text style={styles.btnVoltarText}>Registrar Novo Local</Text>
            </TouchableOpacity>
          </View>
        }
        renderItem={({ item }) => (
          <CheckInCard
            item={item}
            onPress={(registro) =>
              navigation.navigate('Detalhes', { checkIn: registro })
            }
            onDelete={onDeleteCheckIn}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  filtrosWrapper: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  filtrosContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
  },
  filtroChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    marginRight: 8,
  },
  filtroChipAtivo: {
    backgroundColor: '#1E3A8A',
  },
  filtroChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4B5563',
  },
  filtroChipTextAtivo: {
    color: '#FFFFFF',
  },
  listaContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  vazioBox: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 48,
    paddingHorizontal: 24,
  },
  vazioTitulo: {
    fontSize: 17,
    fontWeight: '700',
    color: '#374151',
    marginTop: 12,
  },
  vazioSubtitulo: {
    fontSize: 13,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 16,
  },
  btnVoltar: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },
  btnVoltarText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13,
  },
});