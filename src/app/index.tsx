import { Link } from "expo-router";
import { StyleSheet, View } from "react-native";

export default function Home() {
  return (
    <View style={styles.container}>
      <Link href="/vagas" style={styles.link}>a) Reservar vaga</Link>
      <Link href="/senha" style={styles.link}>b) Senha</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", gap: 24 },
  link: { fontSize: 22, color: "#0a7ea4" },
});
