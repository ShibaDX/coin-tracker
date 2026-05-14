import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { DADOS_DESPESAS } from '../../mocks/despesa';
import { useRouter } from "expo-router";

export default function HomeScreen() {
  const router = useRouter();

  // Função de formatação para garantir o padrão R$ X,XX (Fase 5 Bônus adiantada)
  const formatarMoeda = (valor) => {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  // Componente de renderização do Card otimizado (Fase 3.3)
  function renderDespesa({ item }) {
    return (
      <TouchableOpacity>
      <View style={styles.card}>
        {/* Lado Esquerdo do Card: Textos principais */}
        <View style={styles.cardConteudoEsquerdo}>
          <Text style={styles.cardTitulo} numberOfLines={1}>
            {item.titulo}
          </Text>
          <Text style={styles.cardCategoria}>
            {item.categoria}
          </Text>
        </View>

        {/* Lado Direito do Card: Data e Valor */}
        <View style={styles.cardConteudoDireito}>
          <Text style={styles.cardData}>
            {`${item.data} - ${item.hora}`}
          </Text>
          <Text style={styles.cardValor}>
            {formatarMoeda(item.valor)}
          </Text>
        </View>
      </View>
      </TouchableOpacity>
    );
  }

  return (
    // Removido o ScrollView externo para não conflitar com a FlatList (Boa prática de performance nativa [cite: 54])
    <View style={styles.background}>
      <View style={styles.header}>
        <Text style={styles.textNome}>Olá, Rodrigo Garro</Text>
        <Text style={styles.textSaldo}>Saldo: R$ 8.000.000,00</Text>
      </View>

      {/* Listagem Otimizada conforme Fase 3 [cite: 70, 74] */}
      <FlatList
        data={DADOS_DESPESAS}
        keyExtractor={(item) => item.id}
        renderItem={renderDespesa}
        // Estilo aplicado diretamente ao container da lista para espaçamento
        contentContainerStyle={styles.listaContainer} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: "#9ef01a", // Cor mantida do seu código original
  },
  header: {
    padding: 20,
    backgroundColor: "#38b000",
    borderBottomStartRadius: 20,
    borderBottomEndRadius: 20,
    // Adicionado padding superior para Safe Area manual se necessário
    paddingTop: 40, 
  },
  textNome: {
    fontSize: 18,
    fontWeight: "600",
    color: "#FFF",
    marginTop: 10,
  },
  textSaldo: {
    fontSize: 24,
    fontWeight: "800",
    color: "#FFF",
  },
  listaContainer: {
    paddingHorizontal: 15,
    paddingTop: 15,
    paddingBottom: 20, // Espaço no final da lista
  },
  
  // === ESTILIZAÇÃO DO CARD (Baseada na imagem fornecida) ===
  card: {
    backgroundColor: "#FFF",
    width: "100%",
    // Height automático baseado no conteúdo ou definido (ex: 90) para consistência
    padding: 15,
    borderRadius: 15, // Cantos arredondados conforme rascunho
    flexDirection: 'row', // Alinha conteúdo esquerdo e direito horizontalmente
    justifyContent: 'space-between', // Empurra os blocos para as extremidades
    marginBottom: 10, // Espaçamento entre cards

    // Sombras leves para dar profundidade (Boa prática de UI [cite: 48])
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
  },
  
  // Container para Título e Categoria (Alinhado à esquerda)
  cardConteudoEsquerdo: {
    flex: 1, // Ocupa o espaço disponível mantendo o direito no lugar
    justifyContent: 'space-between', // Separa título e categoria verticalmente
    paddingRight: 10, // Espaço para não encostar na data/valor
  },
  cardTitulo: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
  },
  cardCategoria: {
    fontSize: 14,
    color: '#666',
    textTransform: 'capitalize', // Primeira letra maiúscula
    marginTop: 10
  },

  // Container para Data e Valor (Alinhado à direita)
  cardConteudoDireito: {
    alignItems: 'flex-end', // Alinha os textos internamente à direita
    justifyContent: 'space-between', // Separa data e valor verticalmente
  },
  cardData: {
    fontSize: 12,
    color: '#999',
  },
  cardValor: {
    fontSize: 20,
    fontWeight: '800',
    color: '#333',
  },
});