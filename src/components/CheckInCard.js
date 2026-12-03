import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { formatarCoordenada } from '../utils/geoUtils';

const CORES_CATEGORIA = {
  Estudo: { bg: '#DBEAFE', text: '#1E40AF', icon: 'school-outline' },
  Trabalho: { bg: '#FEF3C7', text: '#92400E', icon: 'briefcase-outline' },
  Lazer: { bg: '#D1FAE5', text: '#065F46', icon: 'cafe-outline' },
  Viagem: { bg: '#EDE9FE', text: '#5B21B6', icon: 'airplane-outline' },
};

export default function CheckInCard({ item, onPress, onDelete }) {
  const [confirmandoExclusao, setConfirmandoExclusao] = useState(false);

  const estiloCat = CORES_CATEGORIA[item.categoria] || {
    bg: '#F3F4F6',
    text: '#374151',
    icon: 'location-outline',
  };

  const handleExcluir = () => {
    if (!confirmandoExclusao) {
      setConfirmandoExclusao(true);
      return;
    }
    setConfirmandoExclusao(false);
    onDelete(item.id);
  };

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
      onPress={() => onPress(item)}
    >
      <View style={styles.topRow}>
        <View style={[styles.badge, { backgroundColor: estiloCat.bg }]}>
          <Ionicons name={estiloCat.icon} size={14} color={estiloCat.text} />
          <Text style={[styles.badgeText, { color: estiloCat.text }]}>
            {item.categoria}
          </Text>
        </View>
        <Text style={styles.dataText}>{item.dataHora}</Text>
      </View>

      <Text style={styles.titulo}>{item.titulo}</Text>
      <Text style={styles.endereco} numberOfLines={2}>
        {item.endereco}
      </Text>

      <View style={styles.coordBox}>
        <Ionicons name="navigate-circle-outline" size={16} color="#2563EB" />
        <Text style={styles.coordText}>
          Lat: {formatarCoordenada(item.latitude)} | Lon:{' '}
          {formatarCoordenada(item.longitude)}
        </Text>
      </View>

      <View style={styles.footerRow}>
        <View style={styles.verDetalhes}>
          <Text style={styles.verDetalhesText}>Ver detalhes e distância</Text>
          <Ionicons name="chevron-forward" size={16} color="#2563EB" />
        </View>

        <View style={styles.acoesExclusao}>
          {confirmandoExclusao && (
            <TouchableOpacity
              style={styles.btnCancelar}
              onPress={() => setConfirmandoExclusao(false)}
            >
              <Text style={styles.btnCancelarText}>Cancelar</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity
            style={[
              styles.btnExcluir,
              confirmandoExclusao && styles.btnExcluirConfirmar,
            ]}
            onPress={handleExcluir}
          >
            <Ionicons
              name={confirmandoExclusao ? 'checkmark-circle' : 'trash-outline'}
              size={15}
              color={confirmandoExclusao ? '#FFFFFF' : '#DC2626'}
            />
            <Text
              style={[
                styles.btnExcluirText,
                confirmandoExclusao && { color: '#FFFFFF' },
              ]}
            >
              {confirmandoExclusao ? 'Confirmar' : 'Excluir'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    gap: 5,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
  },
  dataText: {
    fontSize: 12,
    color: '#6B7280',
  },
  titulo: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  endereco: {
    fontSize: 13,
    color: '#4B5563',
    marginBottom: 10,
    lineHeight: 18,
  },
  coordBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    gap: 6,
    marginBottom: 12,
  },
  coordText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1D4ED8',
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    paddingTop: 10,
  },
  verDetalhes: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  verDetalhesText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#2563EB',
  },
  acoesExclusao: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  btnCancelar: {
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 6,
    backgroundColor: '#F3F4F6',
  },
  btnCancelarText: {
    fontSize: 12,
    color: '#4B5563',
    fontWeight: '600',
  },
  btnExcluir: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
    backgroundColor: '#FEF2F2',
  },
  btnExcluirConfirmar: {
    backgroundColor: '#DC2626',
  },
  btnExcluirText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#DC2626',
  },
});