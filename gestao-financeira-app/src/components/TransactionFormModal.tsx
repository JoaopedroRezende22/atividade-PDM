import { useEffect, useMemo, useState } from "react";
import { Alert, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { Category, Transaction, TransactionPayload } from "../types";

type Props = {
  visible: boolean;
  categories: Category[];
  transaction?: Transaction | null;
  onClose: () => void;
  onSubmit: (payload: TransactionPayload, transactionId?: string) => Promise<void>;
};

export function TransactionFormModal({ visible, categories, transaction, onClose, onSubmit }: Props) {
  const [description, setDescription] = useState("");
  const [value, setValue] = useState("");
  const [date, setDate] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [loading, setLoading] = useState(false);

  const selectedCategory = useMemo(
    () => categories.find((category) => category.id === categoryId),
    [categories, categoryId]
  );

  useEffect(() => {
    if (!visible) {
      return;
    }

    setDescription(transaction?.description ?? "");
    setValue(transaction ? String(transaction.value) : "");
    setDate(transaction ? transaction.date.slice(0, 10) : new Date().toISOString().slice(0, 10));
    setCategoryId(transaction?.categoryId ?? categories[0]?.id ?? "");
  }, [visible, transaction, categories]);

  async function handleSubmit() {
    const parsedValue = Number(value.replace(",", "."));

    if (!description.trim() || Number.isNaN(parsedValue) || parsedValue <= 0 || !categoryId) {
      Alert.alert("Dados invalidos", "Preencha descricao, valor e categoria.");
      return;
    }

    try {
      setLoading(true);
      await onSubmit(
        {
          description: description.trim(),
          value: parsedValue,
          date: new Date(`${date}T12:00:00.000Z`).toISOString(),
          categoryId
        },
        transaction?.id
      );
      onClose();
    } catch (error) {
      Alert.alert("Erro", error instanceof Error ? error.message : "Nao foi possivel salvar.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal animationType="slide" visible={visible} onRequestClose={onClose}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>{transaction ? "Editar transacao" : "Nova transacao"}</Text>

        <TextInput style={styles.input} placeholder="Descricao" value={description} onChangeText={setDescription} />
        <TextInput
          keyboardType="decimal-pad"
          style={styles.input}
          placeholder="Valor"
          value={value}
          onChangeText={setValue}
        />
        <TextInput style={styles.input} placeholder="Data AAAA-MM-DD" value={date} onChangeText={setDate} />

        <Text style={styles.sectionTitle}>Categoria</Text>
        <View style={styles.categoryGrid}>
          {categories.map((category) => (
            <Pressable
              key={category.id}
              style={[
                styles.categoryButton,
                categoryId === category.id && { borderColor: category.background, backgroundColor: "#F8FAFC" }
              ]}
              onPress={() => setCategoryId(category.id)}
            >
              <View style={[styles.swatch, { backgroundColor: category.background }]} />
              <Text style={styles.categoryText}>{category.displayName}</Text>
            </Pressable>
          ))}
        </View>

        {selectedCategory ? <Text style={styles.helper}>{selectedCategory.isIncome ? "Receita" : "Despesa"}</Text> : null}

        <View style={styles.actions}>
          <Pressable style={[styles.actionButton, styles.secondary]} onPress={onClose}>
            <Text style={styles.secondaryText}>Cancelar</Text>
          </Pressable>
          <Pressable style={[styles.actionButton, styles.primary]} onPress={handleSubmit} disabled={loading}>
            <Text style={styles.primaryText}>{loading ? "Salvando..." : "Salvar"}</Text>
          </Pressable>
        </View>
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
    marginBottom: 20
  },
  input: {
    height: 52,
    borderRadius: 8,
    paddingHorizontal: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    backgroundColor: "#FFFFFF"
  },
  sectionTitle: {
    color: "#0F172A",
    fontSize: 16,
    fontWeight: "800",
    marginTop: 8,
    marginBottom: 10
  },
  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10
  },
  categoryButton: {
    width: "47%",
    minHeight: 48,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderRadius: 8,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    backgroundColor: "#FFFFFF"
  },
  swatch: {
    width: 16,
    height: 16,
    borderRadius: 8
  },
  categoryText: {
    flex: 1,
    color: "#0F172A",
    fontSize: 13,
    fontWeight: "700"
  },
  helper: {
    color: "#64748B",
    marginTop: 12
  },
  actions: {
    flexDirection: "row",
    gap: 12,
    marginTop: 24
  },
  actionButton: {
    flex: 1,
    height: 52,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8
  },
  primary: {
    backgroundColor: "#0F766E"
  },
  secondary: {
    borderWidth: 1,
    borderColor: "#CBD5E1",
    backgroundColor: "#FFFFFF"
  },
  primaryText: {
    color: "#FFFFFF",
    fontWeight: "800"
  },
  secondaryText: {
    color: "#0F172A",
    fontWeight: "800"
  }
});
