import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

const API_URL = 'https://rickandmortyapi.com/api/character';

export default function App() {
  const [personagens, setPersonagens] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  async function carregarPersonagens() {
    setCarregando(true);
    setErro(null);
    try {
      const resposta = await fetch(API_URL);
      if (!resposta.ok) throw new Error('Erro ao buscar dados');
      const dados = await resposta.json();
      setPersonagens(dados.results);
    } catch (e) {
      setErro('Não foi possível carregar os personagens.');
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarPersonagens();
  }, []);

  function renderItem({ item }) {
    return (
      <View style={styles.card}>
        <Image source={{ uri: item.image }} style={styles.imagem} />
        <View style={styles.info}>
          <Text style={styles.nome}>{item.name}</Text>
          <Text>Status: {item.status}</Text>
          <Text>Espécie: {item.species}</Text>
        </View>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      <Text style={styles.titulo}>Personagens de Rick and Morty</Text>

      {carregando ? (
        <ActivityIndicator size="large" color="#2E7D32" style={{ marginTop: 40 }} />
      ) : erro ? (
        <View style={styles.centro}>
          <Text style={styles.erro}>{erro}</Text>
          <TouchableOpacity style={styles.botao} onPress={carregarPersonagens}>
            <Text style={styles.textoBotao}>Tentar novamente</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={personagens}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderItem}
          contentContainerStyle={{ padding: 12 }}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f2f2', paddingTop: 30 },
  titulo: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginVertical: 12 },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 10,
    marginBottom: 10,
    overflow: 'hidden',
    elevation: 2,
  },
  imagem: { width: 90, height: 90 },
  info: { flex: 1, padding: 10, justifyContent: 'center' },
  nome: { fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  centro: { alignItems: 'center', marginTop: 40 },
  erro: { color: '#c62828', marginBottom: 12 },
  botao: { backgroundColor: '#2E7D32', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 8 },
  textoBotao: { color: '#fff', fontWeight: 'bold' },
});
