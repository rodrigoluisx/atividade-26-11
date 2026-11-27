import { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";

export default function Vagas() {
  const [vagas, setVagas] = useState(5);
  const lotada = vagas === 0;

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Vagas disponíveis: {vagas}</Text>
      {lotada && <Text style={styles.lotada}>Turma lotada</Text>}
      <Button
        title="Reservar vaga"
        disabled={lotada}
        onPress={() => setVagas((v) => Math.max(0, v - 1))}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 24, gap: 16 },
  titulo: { fontSize: 24, textAlign: "center" },
  lotada: { fontSize: 20, color: "red", textAlign: "center" },
});
