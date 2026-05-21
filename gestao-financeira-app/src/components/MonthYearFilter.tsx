import { Pressable, StyleSheet, Text, View } from "react-native";

type Props = {
  month: number;
  year: number;
  onChange: (month: number, year: number) => void;
};

const monthNames = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];

export function MonthYearFilter({ month, year, onChange }: Props) {
  function moveMonth(direction: -1 | 1) {
    const next = month + direction;

    if (next < 1) {
      onChange(12, year - 1);
      return;
    }

    if (next > 12) {
      onChange(1, year + 1);
      return;
    }

    onChange(next, year);
  }

  return (
    <View style={styles.container}>
      <Pressable style={styles.button} onPress={() => moveMonth(-1)}>
        <Text style={styles.buttonText}>‹</Text>
      </Pressable>
      <View style={styles.current}>
        <Text style={styles.month}>{monthNames[month - 1]}</Text>
        <Text style={styles.year}>{year}</Text>
      </View>
      <Pressable style={styles.button} onPress={() => moveMonth(1)}>
        <Text style={styles.buttonText}>›</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 16
  },
  button: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    backgroundColor: "#E2E8F0"
  },
  buttonText: {
    color: "#0F172A",
    fontSize: 28,
    fontWeight: "700"
  },
  current: {
    alignItems: "center"
  },
  month: {
    color: "#0F172A",
    fontSize: 18,
    fontWeight: "800"
  },
  year: {
    color: "#64748B",
    fontSize: 13,
    fontWeight: "600"
  }
});
