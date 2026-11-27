import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

export default function Senha() {
  const [senha, setSenha] = useState("");
  const [confirmar, setConfirmar] = useState("");

  // Só mostra mensagem depois que o segundo campo tiver algo
  const mensagem =
    confirmar === ""
      ? null
      : senha === confirmar
      ? "As senhas coincidem"
      : "As senhas são diferentes";

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Senha"
        secureTextEntry
        value={senha}
        onChangeText={setSenha}
      />
      <TextInput
        style={styles.input}
        placeholder="Confirme a senha"
        secureTextEntry
        value={confirmar}
        onChangeText={setConfirmar}
      />
      {mensagem && (
        <Text
          style={[
            styles.msg,
            { color: senha === confirmar ? "green" : "red" },
          ]}
        >
          {mensagem}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 24, gap: 16 },
  input: { borderWidth: 1, borderColor: "#999", borderRadius: 8, padding: 12 },
  msg: { fontSize: 18, textAlign: "center" },
});
