import { useRouter } from 'expo-router';
import { useAuth } from '../../context/AuthContext'; // Importe o hook
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PerfilScreen() {
  const { logout } = useAuth(); // Extraia a função logout

async function onSairPress() {
        try {
            await logout(); // Limpa o storage e manda para o Login
        } catch (error) {
            console.error("Erro ao deslogar", error);
        }
    }

  return (
    <SafeAreaView style={styles.container}>
      <View>
        <Text style={styles.title}>Meu Perfil</Text>

        {/* Container horizontal: Foto na esquerda, Informações na direita */}
        <View style={styles.headerPerfil}>
          <Image
            style={styles.imgPerfil}
            source={{ uri: "https://i.pinimg.com/736x/da/0a/d1/da0ad15fd2f6af1a5b9b112088e46e5f.jpg" }}
          />
          
          {/* Novo Container Vertical para os textos */}
          <View style={styles.infoContainer}>
            <Text style={styles.nomePerfil}>Rodrigo Garro</Text>
            <Text style={styles.saldoTexto}>Saldo Atual: R$ 8.000.000,00</Text>
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.botaoSair}>
          <Text style={styles.botaoTexto} onPress={onSairPress}>Sair</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: '#FFF',
  },
  title: {
    fontWeight: "700",
    fontSize: 30,
    marginTop: 15,
    marginBottom: 20,
  },
  headerPerfil: {
    flexDirection: 'row', 
    alignItems: 'center', // Garante que a foto e o bloco de texto fiquem alinhados pelo centro
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  imgPerfil: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  infoContainer: {
    flex: 1, // Faz o container ocupar o resto do espaço
    marginLeft: 20, // Espaçamento entre a foto e os textos
    alignItems: 'flex-end', // Alinha os textos à direita conforme solicitado anteriormente
  },
  nomePerfil: {
    fontSize: 22,
    fontWeight: '600',
    color: '#333',
  },
  saldoTexto: {
    fontSize: 16,
    color: '#666',
    marginTop: 4, // Pequeno espaçamento entre o nome e o saldo
  },
  footer: {
    flex: 1,
    justifyContent: 'flex-end',
    marginBottom: 30,
    alignItems: 'center',
  },
  botaoSair: {
    width: '100%',
    height: 55,
    backgroundColor: "#ff4f4f",
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  botaoTexto: {
    fontSize: 18,
    fontWeight: 'bold',
    color: "#FFF",
  }
});