import { StyleSheet, Text, View } from "react-native";
import type { Registro } from "../types/registro";

type Props = { registro: Registro };

export function RegistroCard({ registro }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.nome}>{registro.titulo}</Text>
      <Text style={styles.detalhe}>Local: {registro.local}</Text>
      <Text style={styles.detalhe}>Situação: {registro.status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#dce3eb",
    marginBottom: 12,
  },
  nome: { fontSize: 17, fontWeight: "700", marginBottom: 8 },
  detalhe: { fontSize: 14, color: "#485464", marginBottom: 4 },
});
