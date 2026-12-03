import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import * as Location from 'expo-location';
import { Ionicons } from '@expo/vector-icons';
import { formatarCoordenada } from '../utils/geoUtils';

const CATEGORIAS = ['Estudo', 'Trabalho', 'Lazer', 'Viagem'];

export default function HomeScreen({
  navigation,
  checkIns,
  onAddCheckIn,
  localizacaoAtual,
  setLocalizacaoAtual,
}) {
  const [statusPermissao, setStatusPermissao] = useState('carregando');
  const [carregandoGps, setCarregandoGps] = useState(false);
  const [enderecoAtual, setEnderecoAtual] = useState('Obtendo endereço...');

  const [titulo, setTitulo] = useState('');
  const [categoria, setCategoria] = useState('Estudo');
  const [observacao, setObservacao] = useState('');
  const [feedback, setFeedback] = useState(null);

  const obterLocalizacao = useCallback(async () => {
    setCarregandoGps(true);
    setFeedback(null);

    try {
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== 'granted') {
        setStatusPermissao('negada');
        setCarregandoGps(false);
        return;
      }

      setStatusPermissao('concedida');

      const posicao = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      const coords = {
        latitude: posicao.coords.latitude,
        longitude: posicao.coords.longitude,
        precisao: posicao.coords.accuracy,
      };

      setLocalizacaoAtual(coords);

      try {
        const enderecos = await Location.reverseGeocodeAsync({
          latitude: coords.latitude,
          longitude: coords.longitude,
        });

        if (enderecos && enderecos.length > 0) {
          const item = enderecos[0];
          const partes = [
            item.street,
            item.streetNumber,
            item.district || item.subregion,
            item.city,
            item.region,
          ].filter(Boolean);

          setEnderecoAtual(
            partes.length > 0
              ? partes.join(', ')
              : `Lat ${formatarCoordenada(coords.latitude)}, Lon ${formatarCoordenada(coords.longitude)}`
          );
        } else {
          setEnderecoAtual(
            `Coordenadas GPS (${formatarCoordenada(coords.latitude)}, ${formatarCoordenada(coords.longitude)})`
          );
        }
      } catch (geoErr) {
        setEnderecoAtual(
          `Localização GPS (${formatarCoordenada(coords.latitude)}, ${formatarCoordenada(coords.longitude)})`
        );
      }
    } catch (error) {
      setStatusPermissao('negada');
    } finally {
      setCarregandoGps(false);
    }
  }, [setLocalizacaoAtual]);

  useEffect(() => {
    obterLocalizacao();
  }, [obterLocalizacao]);

  const ativarModoDemonstracao = () => {
    const coordsDemo = {
      latitude: -23.56141,
      longitude: -46.65588,
      precisao: 15,
    };
    setLocalizacaoAtual(coordsDemo);
    setEnderecoAtual('Av. Paulista, 1578 - Bela Vista, São Paulo - SP (Modo Demo)');
    setStatusPermissao('demo');
    setFeedback({
      tipo: 'info',
      texto: 'Modo demonstração ativado com coordenadas de exemplo.',
    });
  };

  const handleSalvarCheckIn = () => {
    if (!titulo.trim()) {
      setFeedback({
        tipo: 'erro',
        texto: 'Informe um nome para o local antes de salvar o check-in.',
      });
      return;
    }

    if (!localizacaoAtual) {
      setFeedback({
        tipo: 'erro',
        texto: 'Aguarde a obtenção das coordenadas GPS ou ative o modo demonstração.',
      });
      return;
    }

    const agora = new Date();
    const dataFormatada = `${agora.toLocaleDateString('pt-BR')} às ${agora
      .toLocaleTimeString('pt-BR')
      .slice(0, 5)}`;

    const novoCheckIn = {
      id: String(Date.now()),
      titulo: titulo.trim(),
      categoria,
      observacao: observacao.trim() || 'Sem observações adicionais.',
      endereco: enderecoAtual,
      latitude: localizacaoAtual.latitude,
      longitude: localizacaoAtual.longitude,
      dataHora: dataFormatada,
    };

    onAddCheckIn(novoCheckIn);
    setTitulo('');
    setObservacao('');
    setFeedback({
      tipo: 'sucesso',
      texto: `Check-in "${novoCheckIn.titulo}" registrado com sucesso!`,
    });
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.headerBanner}>
        <View style={styles.headerTextGroup}>
          <Text style={styles.headerTitle}>GeoCheck Mobile</Text>
          <Text style={styles.headerSubtitle}>
            Registre lugares visitados com geolocalização nativa
          </Text>
        </View>
        <TouchableOpacity
          style={styles.btnHistoricoTop}
          onPress={() => navigation.navigate('Historico')}
        >
          <Ionicons name="list" size={18} color="#1E3A8A" />
          <Text style={styles.btnHistoricoTopText}>
            Salvos ({checkIns.length})
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View style={styles.cardTitleRow}>
            <Ionicons name="location" size={20} color="#2563EB" />
            <Text style={styles.cardTitle}>Minha Localização Atual</Text>
          </View>
          <TouchableOpacity
            style={styles.btnAtualizar}
            onPress={obterLocalizacao}
            disabled={carregandoGps}
          >
            <Ionicons name="refresh" size={16} color="#2563EB" />
            <Text style={styles.btnAtualizarText}>Atualizar</Text>
          </TouchableOpacity>
        </View>

        {carregandoGps ? (
          <View style={styles.loadingBox}>
            <ActivityIndicator size="small" color="#2563EB" />
            <Text style={styles.loadingText}>Buscando sinal de GPS...</Text>
          </View>
        ) : statusPermissao === 'negada' ? (
          <View style={styles.permissaoNegadaBox}>
            <Ionicons name="warning-outline" size={28} color="#B45309" />
            <Text style={styles.permissaoTitulo}>
              Permissão de localização negada
            </Text>
            <Text style={styles.permissaoDescricao}>
              Para capturar suas coordenadas reais, autorize o acesso à
              localização nas configurações do navegador ou aparelho.
            </Text>
            <View style={styles.permissaoBotoes}>
              <TouchableOpacity
                style={styles.btnPrimarioPequeno}
                onPress={obterLocalizacao}
              >
                <Text style={styles.btnPrimarioPequenoText}>
                  Tentar Novamente
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.btnSecundarioPequeno}
                onPress={ativarModoDemonstracao}
              >
                <Text style={styles.btnSecundarioPequenoText}>
                  Usar Modo Demo
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : localizacaoAtual ? (
          <View>
            <Text style={styles.enderecoAtualText}>{enderecoAtual}</Text>
            <View style={styles.gridCoords}>
              <View style={styles.coordItem}>
                <Text style={styles.coordLabel}>LATITUDE</Text>
                <Text style={styles.coordValor}>
                  {formatarCoordenada(localizacaoAtual.latitude)}
                </Text>
              </View>
              <View style={styles.coordItem}>
                <Text style={styles.coordLabel}>LONGITUDE</Text>
                <Text style={styles.coordValor}>
                  {formatarCoordenada(localizacaoAtual.longitude)}
                </Text>
              </View>
              <View style={styles.coordItem}>
                <Text style={styles.coordLabel}>PRECISÃO</Text>
                <Text style={styles.coordValor}>
                  {localizacaoAtual.precisao
                    ? `±${Math.round(localizacaoAtual.precisao)}m`
                    : 'GPS'}
                </Text>
              </View>
            </View>
          </View>
        ) : null}
      </View>

      <View style={styles.card}>
        <View style={styles.cardTitleRow}>
          <Ionicons name="add-circle" size={20} color="#059669" />
          <Text style={styles.cardTitle}>Registrar Novo Check-in</Text>
        </View>

        <Text style={styles.label}>Nome do Local *</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: Campus Universitário, Biblioteca, Cafeteria..."
          placeholderTextColor="#9CA3AF"
          value={titulo}
          onChangeText={setTitulo}
        />

        <Text style={styles.label}>Categoria</Text>
        <View style={styles.categoriasRow}>
          {CATEGORIAS.map((cat) => {
            const ativo = categoria === cat;
            return (
              <TouchableOpacity
                key={cat}
                style={[styles.chip, ativo && styles.chipAtivo]}
                onPress={() => setCategoria(cat)}
              >
                <Text style={[styles.chipText, ativo && styles.chipTextAtivo]}>
                  {cat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={styles.label}>Observação (opcional)</Text>
        <TextInput
          style={[styles.input, styles.inputMultiline]}
          placeholder="Ex: Aula de Desenvolvimento Mobile com Prof. Dionésio"
          placeholderTextColor="#9CA3AF"
          value={observacao}
          onChangeText={setObservacao}
          multiline
        />

        {feedback && (
          <View
            style={[
              styles.feedbackBox,
              feedback.tipo === 'erro'
                ? styles.feedbackErro
                : feedback.tipo === 'sucesso'
                ? styles.feedbackSucesso
                : styles.feedbackInfo,
            ]}
          >
            <Text
              style={[
                styles.feedbackText,
                feedback.tipo === 'erro'
                  ? { color: '#991B1B' }
                  : feedback.tipo === 'sucesso'
                  ? { color: '#065F46' }
                  : { color: '#1E40AF' },
              ]}
            >
              {feedback.texto}
            </Text>
          </View>
        )}

        <TouchableOpacity
          style={styles.btnSalvar}
          onPress={handleSalvarCheckIn}
        >
          <Ionicons name="pin" size={18} color="#FFFFFF" />
          <Text style={styles.btnSalvarText}>Salvar Check-in neste Local</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.btnIrHistorico}
        onPress={() => navigation.navigate('Historico')}
      >
        <Ionicons name="map-outline" size={20} color="#1E3A8A" />
        <Text style={styles.btnIrHistoricoText}>
          Explorar Histórico de Locais ({checkIns.length})
        </Text>
        <Ionicons name="arrow-forward" size={18} color="#1E3A8A" />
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
  headerBanner: {
    backgroundColor: '#1E3A8A',
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTextGroup: {
    flex: 1,
    paddingRight: 10,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#DBEAFE',
    marginTop: 4,
  },
  btnHistoricoTop: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    gap: 6,
  },
  btnHistoricoTopText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1E3A8A',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  cardTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  btnAtualizar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    gap: 4,
  },
  btnAtualizarText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2563EB',
  },
  loadingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
    gap: 10,
  },
  loadingText: {
    fontSize: 14,
    color: '#4B5563',
  },
  permissaoNegadaBox: {
    backgroundColor: '#FFFBEB',
    borderWidth: 1,
    borderColor: '#FDE68A',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
  },
  permissaoTitulo: {
    fontSize: 15,
    fontWeight: '700',
    color: '#92400E',
    marginTop: 6,
    marginBottom: 4,
  },
  permissaoDescricao: {
    fontSize: 13,
    color: '#78350F',
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 12,
  },
  permissaoBotoes: {
    flexDirection: 'row',
    gap: 8,
  },
  btnPrimarioPequeno: {
    backgroundColor: '#D97706',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  btnPrimarioPequenoText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  btnSecundarioPequeno: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D97706',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  btnSecundarioPequenoText: {
    color: '#92400E',
    fontSize: 12,
    fontWeight: '700',
  },
  enderecoAtualText: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 12,
    lineHeight: 20,
  },
  gridCoords: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#F9FAFB',
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  coordItem: {
    alignItems: 'center',
    flex: 1,
  },
  coordLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#6B7280',
    marginBottom: 2,
  },
  coordValor: {
    fontSize: 13,
    fontWeight: '700',
    color: '#111827',
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
    marginTop: 10,
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#111827',
  },
  inputMultiline: {
    minHeight: 64,
    textAlignVertical: 'top',
  },
  categoriasRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  chipAtivo: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4B5563',
  },
  chipTextAtivo: {
    color: '#FFFFFF',
  },
  feedbackBox: {
    padding: 10,
    borderRadius: 8,
    marginTop: 12,
  },
  feedbackErro: {
    backgroundColor: '#FEE2E2',
  },
  feedbackSucesso: {
    backgroundColor: '#D1FAE5',
  },
  feedbackInfo: {
    backgroundColor: '#DBEAFE',
  },
  feedbackText: {
    fontSize: 13,
    fontWeight: '600',
  },
  btnSalvar: {
    backgroundColor: '#059669',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
    borderRadius: 12,
    marginTop: 14,
    gap: 8,
  },
  btnSalvarText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  btnIrHistorico: {
    backgroundColor: '#DBEAFE',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  btnIrHistoricoText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E3A8A',
  },
});