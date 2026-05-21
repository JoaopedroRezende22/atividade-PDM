import { Pressable, StyleSheet, Text, View } from "react-native";
import { Transaction } from "../types";
import { formatCurrency, formatDate } from "../utils/currency";

type Props = {
  transaction: Transaction;
  onEdit: (transaction: Transaction) => void;
  onDelete: (transaction: Transaction) => void;
};

export function TransactionItem({ transaction, onEdit, onDelete }: Props) {
  const isIncome = transaction.category.isIncome;

  return (
    <Pressable
      style={styles.container}
      onPress={() => onEdit(transaction)}
      onLongPress={() => onDelete(transaction)}
      delayLongPress={450}
    >
      <View style={[styles.icon, { backgroundColor: transaction.category.background }]}>
        <Text style={styles.iconText}>{transaction.category.displayName.slice(0, 1)}</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.description}>{transaction.description}</Text>
        <Text style={styles.meta}>
          {transaction.category.displayName} • {formatDate(transaction.date)}
        </Text>
      </View>
      <Text style={[styles.value, isIncome ? styles.income : styles.expense]}>
        {isIncome ? "+" : "-"} {formatCurrency(transaction.value)}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 72,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderRadius: 8,
    padding: 12,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8F0"
  },
  icon: {
    width: 42,
    height: 42,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center"
  },
  iconText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "800"
  },
  content: {
    flex: 1
  },
  description: {
    color: "#0F172A",
    fontSize: 15,
    fontWeight: "700"
  },
  meta: {
    color: "#64748B",
    fontSize: 12,
    marginTop: 4
  },
  value: {
    maxWidth: 122,
    textAlign: "right",
    fontSize: 14,
    fontWeight: "800"
  },
  income: {
    color: "#15803D"
  },
  expense: {
    color: "#DC2626"
  }
});
