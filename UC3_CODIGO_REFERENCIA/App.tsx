import { useState } from "react";
import {
  Pressable, ScrollView, StyleSheet, Text,
  TextInput, View,
} from "react-native";
import {
  SafeAreaProvider, SafeAreaView,
} from "react-native-safe-area-context";
import { RegistroCard } from "./src/components/RegistroCard";
import type { Registro } from "./src/types/registro";

const iniciais: Registro[] = [
  { id: 1, titulo: "Visita técnica", local: "Unidade A", status: "Concluído" },
  { id: 2, titulo: "Inspeção", local: "Unidade B", status: "Pendente" },
];

export default function App() {
  const [tela, setTela] = useState<"lista" | "cadastro">("lista");
  const [registros, setRegistros] = useState<Registro[]>(iniciais);
  const [titulo, setTitulo] = useState("");
  const [local, setLocal] = useState("");
  const [erro, setErro] = useState("");

  function salvar() {
    if (titulo.trim().length < 3 || local.trim().length === 0) {
      setErro("Informe um título e um local válidos.");
      return;
    }

    const proximoId = Math.max(0, ...registros.map(r => r.id)) + 1;
    const novo: Registro = {
      id: proximoId,
      titulo: titulo.trim(),
      local: local.trim(),
      status: "Pendente",
    };

    setRegistros(anteriores => [novo, ...anteriores]);
    setTitulo("");
    setLocal("");
    setErro("");
    setTela("lista");
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.tela}>
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.conteudo}
        >
          {tela === "lista" ? (
            <View>
              <Text style={styles.titulo}>Diário de Campo</Text>
              <Text style={styles.subtitulo}>Meus registros</Text>
              <Text style={styles.contador}>
                Total: {registros.length}
              </Text>

              {registros.map(registro => (
                <RegistroCard key={registro.id} registro={registro} />
              ))}

              <Pressable
                style={styles.botao}
                onPress={() => setTela("cadastro")}
                accessibilityRole="button"
              >
                <Text style={styles.textoBotao}>Novo registro</Text>
              </Pressable>
            </View>
          ) : (
            <View>
              <Text style={styles.titulo}>Novo registro</Text>

              <Text style={styles.rotulo}>Título</Text>
              <TextInput
                style={styles.campo}
                placeholder="Informe o título"
                value={titulo}
                onChangeText={setTitulo}
                accessibilityLabel="Título do registro"
              />

              <Text style={styles.rotulo}>Local</Text>
              <TextInput
                style={styles.campo}
                placeholder="Informe o local"
                value={local}
                onChangeText={setLocal}
                accessibilityLabel="Local do registro"
              />

              {erro !== "" && <Text style={styles.erro}>{erro}</Text>}

              <Pressable
                style={styles.botao}
                onPress={salvar}
                accessibilityRole="button"
              >
                <Text style={styles.textoBotao}>Salvar</Text>
              </Pressable>

              <Pressable
                style={styles.botaoVoltar}
                onPress={() => { setErro(""); setTela("lista"); }}
                accessibilityRole="button"
              >
                <Text>Voltar</Text>
              </Pressable>
            </View>
          )}
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1, backgroundColor: "#f4f6f9" },
  conteudo: {
    padding: 20, paddingBottom: 40,
    width: "100%", maxWidth: 560, alignSelf: "center",
    flexGrow: 1,
  },
  titulo: { fontSize: 26, fontWeight: "700", color: "#172331" },
  subtitulo: { fontSize: 15, color: "#64748b", marginTop: 5 },
  contador: { fontWeight: "600", marginVertical: 20 },
  rotulo: { fontWeight: "600", marginTop: 20, marginBottom: 8 },
  campo: {
    borderWidth: 1, borderColor: "#cbd5e1", borderRadius: 9,
    padding: 12, minHeight: 48, fontSize: 16, backgroundColor: "white",
  },
  botao: {
    marginTop: 20, backgroundColor: "#1c4d7a",
    padding: 16, borderRadius: 9, alignItems: "center",
  },
  textoBotao: { color: "white", fontWeight: "700" },
  botaoVoltar: { alignItems: "center", padding: 16 },
  erro: { color: "#b42318", marginTop: 12 },
});
