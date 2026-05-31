import { StyleSheet, Text, View } from "react-native";

const formatCurrency = (value: number) => {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
};



type Props = {
  income: number;
  expense: number;
  balance: number;
};

export function SummaryCards({ income, expense, balance }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.label}>Receitas</Text>
        <Text style={[styles.value, styles.income]}>{formatCurrency(income)}</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.label}>Despesas</Text>
        <Text style={[styles.value, styles.expense]}>{formatCurrency(expense)}</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.label}>Saldo</Text>
        <Text style={[styles.value, balance >= 0 ? styles.income : styles.expense]}>{formatCurrency(balance)}</Text>
      </View>
    </View>
  );
}



const styles = StyleSheet.create({
  container: {
    gap: 10
  },
  card: {
    borderRadius: 8,
    padding: 16,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8F0"
  },
  label: {
    color: "#64748B",
    fontSize: 13,
    fontWeight: "600"
  },
  value: {
    marginTop: 6,
    color: "#0F172A",
    fontSize: 22,
    fontWeight: "800"
  },
  income: {
    color: "#15803D"
  },
  expense: {
    color: "#DC2626"
  }
});
