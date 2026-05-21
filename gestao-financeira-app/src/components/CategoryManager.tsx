import { useState } from "react";
import { Alert, Modal, Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View } from "react-native";
import { Category, CategoryPayload } from "../types";

type Props = {
  visible: boolean;
  categories: Category[];
  onClose: () => void;
  onCreate: (payload: CategoryPayload) => Promise<void>;
  onDelete: (category: Category) => Promise<void>;
};

export function CategoryManager({ visible, categories, onClose, onCreate, onDelete }: Props) {
  const [displayName, setDisplayName] = useState("");
  const [name, setName] = useState("");
  const [background, setBackground] = useState("#0F766E");
  const [isIncome, setIsIncome] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleCreate() {
    const slug = (name || displayName)
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "_")
      .replace(/^_|_$/g, "");

    if (!displayName.trim() || !slug || !/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(background)) {
      Alert.alert("Dados invalidos", "Informe nome e cor hexadecimal.");
      return;
    }

    try {
      setLoading(true);
      await onCreate({
        name: slug,
        displayName: displayName.trim(),
        icon: isIncome ? "trending-up" : "tag",
        background,
        isIncome
      });
      setDisplayName("");
      setName("");
      setBackground("#0F766E");
      setIsIncome(false);
    } catch (error) {
      Alert.alert("Erro", error instanceof Error ? error.message : "Nao foi possivel criar categoria.");
    } finally {
      setLoading(false);
    }
  }

  function confirmDelete(category: Category) {
    Alert.alert("Excluir categoria", `Deseja excluir ${category.displayName}?`, [
      { text: "Cancelar", style: "cancel" },
      { text: "Excluir", style: "destructive", onPress: () => onDelete(category) }
    ]);
  }

  return (
    <Modal animationType="slide" visible={visible} onRequestClose={onClose}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Categorias</Text>

        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder="Nome exibido"
            value={displayName}
            onChangeText={setDisplayName}
          />
          <TextInput
            autoCapitalize="none"
            style={styles.input}
            placeholder="Identificador opcional"
            value={name}
            onChangeText={setName}
          />
          <TextInput style={styles.input} placeholder="#0F766E" value={background} onChangeText={setBackground} />
          <View style={styles.switchRow}>
            <Text style={styles.switchText}>Categoria de receita</Text>
            <Switch value={isIncome} onValueChange={setIsIncome} />
          </View>
          <Pressable style={styles.primaryButton} onPress={handleCreate} disabled={loading}>
            <Text style={styles.primaryText}>{loading ? "Criando..." : "Criar categoria"}</Text>
          </Pressable>
        </View>

        <View style={styles.list}>
          {categories.map((category) => (
            <Pressable
              key={category.id}
              style={styles.categoryRow}
              onLongPress={() => !category.isDefault && confirmDelete(category)}
            >
              <View style={[styles.swatch, { backgroundColor: category.background }]} />
              <View style={styles.categoryContent}>
                <Text style={styles.categoryName}>{category.displayName}</Text>
                <Text style={styles.categoryMeta}>
                  {category.isIncome ? "Receita" : "Despesa"} {category.isDefault ? "• Padrao" : "• Customizada"}
                </Text>
              </View>
            </Pressable>
          ))}
        </View>

        <Pressable style={styles.secondaryButton} onPress={onClose}>
          <Text style={styles.secondaryText}>Fechar</Text>
        </Pressable>
      </ScrollView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 24,
    backgroundColor: "#F8FAFC"
  },
  title: {
    color: "#0F172A",
    fontSize: 26,
    fontWeight: "800",
    marginBottom: 18
  },
  form: {
    gap: 10,
    marginBottom: 22
  },
  input: {
    height: 50,
    borderRadius: 8,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    backgroundColor: "#FFFFFF"
  },
  switchRow: {
    height: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  switchText: {
    color: "#0F172A",
    fontWeight: "700"
  },
  primaryButton: {
    height: 50,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    backgroundColor: "#0F766E"
  },
  primaryText: {
    color: "#FFFFFF",
    fontWeight: "800"
  },
  list: {
    gap: 10
  },
  categoryRow: {
    minHeight: 62,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    backgroundColor: "#FFFFFF"
  },
  swatch: {
    width: 28,
    height: 28,
    borderRadius: 8
  },
  categoryContent: {
    flex: 1
  },
  categoryName: {
    color: "#0F172A",
    fontSize: 15,
    fontWeight: "800"
  },
  categoryMeta: {
    color: "#64748B",
    marginTop: 4,
    fontSize: 12
  },
  secondaryButton: {
    height: 50,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    marginTop: 22,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    backgroundColor: "#FFFFFF"
  },
  secondaryText: {
    color: "#0F172A",
    fontWeight: "800"
  }
});
