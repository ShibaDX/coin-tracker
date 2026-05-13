import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function LoginScreen() {
    const router = useRouter();

    function onLoginPress() {
        router.replace("/(tabs)/home"); // replace = limpa a pilha de telas do app
    }

    const [secureText, setSecureText] = useState(true);

    function trocarEstadoSenha() {
        if (secureText === true) {
            setSecureText(false)
        } else {
            setSecureText(true)
        }
    }

    return (
        <>
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? 'padding' : 'height'} // android = height , ios = padding
                style={styles.container}>
                <View style={styles.card}>
                    <Text style={styles.cardTitulo}>Entre na sua conta</Text>

                    <Text style={styles.loginTexto}>E-mail</Text>
                    <TextInput style={styles.loginInput} placeholder="Ex: email@example.com" keyboardType="email-address"></TextInput>

                    <Text style={styles.loginTexto}>Senha</Text>
                    <TextInput style={styles.loginInput} placeholder="********" keyboardType="default" secureTextEntry={secureText}></TextInput>

                    <TouchableOpacity style={styles.botaoLogin} onPress={onLoginPress}><Text style={styles.botaoText}>Entrar</Text></TouchableOpacity>

                </View>
            </KeyboardAvoidingView>
        </>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#9ef01a",
        justifyContent: "center",
        alignItems: "center",
        padding: 20,

    },

    card: {
        backgroundColor: "#FFF",
        padding: 30,
        borderRadius: 15,
        alignItems: "center",

        // Sombras
        shadowColor: "#000000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 5, // exclusivo do Android

        width: "100%",
        maxWidth: 350,
    },

    cardTitulo: {
        fontSize: 22,
        fontWeight: "800"
    },

    loginTexto: {
        fontSize: 17,
        display: "flex",
        textAlign: "left",
        alignSelf: "flex-start",
        marginTop: 15

    },

    loginInput: {
        backgroundColor: '#fbfbfd',
        borderColor: "#e5e5ea",
        borderWidth: 1,
        width: "100%",
        height: 50,
        borderRadius: 12,
        marginTop: 5
    },

    botaoLogin: {
        width: 180,
        height: 40,
        backgroundColor: "#38b000",
        borderRadius: 15,
        alignItems: "center",
        alignContent: "center",
        verticalAlign: "auto",
        marginTop: 15

    },

    botaoText: {
        color: "#FFF",
        textAlign: "center",
        textAlignVertical: "center"
    }

})