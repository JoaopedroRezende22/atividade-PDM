import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Dimensions,
  FlatList,
  Pressable,
  RefreshControl,
  SafeAreaView,
  StyleSheet,
  Text,
  View
} from "react-native";
import { PieChart } from "react-native-chart-kit";
import { CategoryManager } from "../components/CategoryManager";
import { MonthYearFilter } from "../components/MonthYearFilter";
import { SummaryCards } from "../components/SummaryCards";
import { TransactionFormModal } from "../components/TransactionFormModal";
import { TransactionItem } from "../components/TransactionItem";
import { useAuth } from "../contexts/AuthContext";
import { api } from "../services/api";
import { Category, CategoryPayload, Transaction, TransactionPayload } from "../types";

const now = new Date();

export function HomeScreen() {
  const { user, signOut } = useAuth();
  const [categories, setCategories] = useState<Category[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [transactionModalVisible, setTransactionModalVisible] = useState(false);
  const [categoryModalVisible, setCategoryModalVisible] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
  const [month, setMonth] = useState(now.getMonth() + 1);
  const [year, setYear] = useState(now.getFullYear());

  const totals = useMemo(() => {
    return transactions.reduce(
      (acc, transaction) => {
        if (transaction.category.isIncome) {
          acc.income += transaction.value;
        } else {
          acc.expense += transaction.value;
        }

        acc.balance = acc.income - acc.expense;
        return acc;
      },
      { income: 0, expense: 0, balance: 0 }
    );
  }, [transactions]);

  const chartData = useMemo(() => {
    const expensesByCategory = transactions
      .filter((transaction) => !transaction.category.isIncome)
      .reduce<Record<string, { name: string; value: number; color: string }>>((acc, transaction) => {
        const key = transaction.categoryId;
        acc[key] = acc[key] ?? {
          name: transaction.category.displayName,
          value: 0,
          color: transaction.category.background
        };
        acc[key].value += transaction.value;
        return acc;
      }, {});

    return Object.values(expensesByCategory).map((item) => ({
      name: item.name,
      population: item.value,
      color: item.color,
      legendFontColor: "#334155",
      legendFontSize: 12
    }));
  }, [transactions]);

  const fetchData = useCallback(async () => {
    const [categoryResponse, transactionResponse] = await Promise.all([
      api.get<Category[]>("/categories"),
      api.get<Transaction[]>("/transactions", { params: { month, year } })
    ]);

    setCategories(categoryResponse.data);
    setTransactions(transactionResponse.data);
  }, [month, year]);

  useEffect(() => {
    setLoading(true);
    fetchData()
      .catch(() => Alert.alert("Erro", "Nao foi possivel carregar os dados da API."))
      .finally(() => setLoading(false));
  }, [fetchData]);

  async function refresh() {
    try {
      setRefreshing(true);
      await fetchData();
    } catch {
      Alert.alert("Erro", "Nao foi possivel atualizar os dados.");
    } finally {
      setRefreshing(false);
    }
  }

  async function saveTransaction(payload: TransactionPayload, transactionId?: string) {
    if (transactionId) {
      await api.put(`/transactions/${transactionId}`, payload);
    } else {
      await api.post("/transactions", payload);
    }

    setEditingTransaction(null);
    await fetchData();
  }

  function openCreateTransaction() {
    setEditingTransaction(null);
    setTransactionModalVisible(true);
  }

  function openEditTransaction(transaction: Transaction) {
    setEditingTransaction(transaction);
    setTransactionModalVisible(true);
  }

  function confirmDeleteTransaction(transaction: Transaction) {
    Alert.alert("Excluir transacao", `Deseja excluir ${transaction.description}?`, [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Excluir",
        style: "destructive",
        onPress: async () => {
          await api.delete(`/transactions/${transaction.id}`);
          await fetchData();
        }
      }
    ]);
  }

  async function createCategory(payload: CategoryPayload) {
    await api.post("/categories", payload);
    await fetchData();
  }

  async function deleteCategory(category: Category) {
    try {
      await api.delete(`/categories/${category.id}`);
      await fetchData();
    } catch {
      Alert.alert("Erro", "Nao foi possivel excluir esta categoria.");
    }
  }

  if (loading) {
    return (
      <SafeAreaView style={styles.loading}>
        <ActivityIndicator size="large" color="#0F766E" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={transactions}
        keyExtractor={(item) => item.id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} />}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <View>
            <View style={styles.header}>
              <View>
                <Text style={styles.welcome}>Bem-vindo, {user?.name}</Text>
                <Text style={styles.subtitle}>Seu resumo financeiro mensal</Text>
              </View>
              <Pressable style={styles.logoutButton} onPress={signOut}>
                <Text style={styles.logoutText}>Sair</Text>
              </Pressable>
            </View>

            <MonthYearFilter month={month} year={year} onChange={(nextMonth, nextYear) => {
              setMonth(nextMonth);
              setYear(nextYear);
            }} />

            <SummaryCards income={totals.income} expense={totals.expense} balance={totals.balance} />

            <View style={styles.actions}>
              <Pressable style={styles.primaryAction} onPress={openCreateTransaction}>
                <Text style={styles.primaryActionText}>Nova transacao</Text>
              </Pressable>
              <Pressable style={styles.secondaryAction} onPress={() => setCategoryModalVisible(true)}>
                <Text style={styles.secondaryActionText}>Categorias</Text>
              </Pressable>
            </View>

            {chartData.length > 0 ? (
              <View style={styles.chartSection}>
                <Text style={styles.sectionTitle}>Despesas por categoria</Text>
                <PieChart
                  data={chartData}
                  width={Dimensions.get("window").width - 32}
                  height={190}
                  chartConfig={{
                    color: () => "#0F172A",
                    labelColor: () => "#334155"
                  }}
                  accessor="population"
                  backgroundColor="transparent"
                  paddingLeft="4"
                  absolute
                />
              </View>
            ) : null}

            <Text style={styles.sectionTitle}>Transacoes</Text>
          </View>
        }
        renderItem={({ item }) => (
          <TransactionItem transaction={item} onEdit={openEditTransaction} onDelete={confirmDeleteTransaction} />
        )}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        ListEmptyComponent={<Text style={styles.empty}>Nenhuma transacao cadastrada neste periodo.</Text>}
      />

      <TransactionFormModal
        visible={transactionModalVisible}
        categories={categories}
        transaction={editingTransaction}
        onClose={() => {
          setTransactionModalVisible(false);
          setEditingTransaction(null);
        }}
        onSubmit={saveTransaction}
      />

      <CategoryManager
        visible={categoryModalVisible}
        categories={categories}
        onClose={() => setCategoryModalVisible(false)}
        onCreate={createCategory}
        onDelete={deleteCategory}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC"
  },
  loading: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F8FAFC"
  },
  content: {
    // Aumentei o padding horizontal para 20 para dar mais respiro nas bordas
    paddingHorizontal: 20, 
    paddingTop: 20, // Isso resolve o nome "Bem-vindo" colado no topo
    paddingBottom: 32
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20, // Espaço maior entre o cabeçalho e o filtro
  },
  welcome: {
    color: "#0F172A",
    fontSize: 22, // Ajustei levemente o tamanho para não "gritar" tanto
    fontWeight: "800",
    maxWidth: '80%', // Evita que nomes muito longos batam no botão Sair
  },
  subtitle: {
    color: "#64748B",
    marginTop: 2
  },
  logoutButton: {
    height: 38,
    paddingHorizontal: 14,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    backgroundColor: "#F1F5F9" // Um tom de cinza mais leve
  },
  logoutText: {
    color: "#475569",
    fontWeight: "700",
    fontSize: 13
  },
  actions: {
    flexDirection: "row",
    gap: 12, // Espaçamento entre os botões
    marginTop: 20,
    marginBottom: 24,
    width: '100%' // Garante ocupação total da largura
  },
  primaryAction: {
    flex: 1, // Faz o botão "Nova Transação" ocupar metade da largura
    height: 52, // Um pouco mais alto para facilitar o toque
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12, // Bordas um pouco mais arredondadas (estética moderna)
    backgroundColor: "#0F766E",
    elevation: 2, // Sombra leve no Android
    shadowColor: "#000", // Sombra no iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  secondaryAction: {
    flex: 1, // Faz o botão "Categorias" ocupar a outra metade exata
    height: 52,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    backgroundColor: "#FFFFFF"
  },
  primaryActionText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 15
  },
  secondaryActionText: {
    color: "#0F172A",
    fontWeight: "700",
    fontSize: 15
  },
  chartSection: {
    marginBottom: 24,
    backgroundColor: '#FFF', // Colocar um fundo branco no gráfico ajuda na leitura
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F1F5F9'
  },
  sectionTitle: {
    color: "#1E293B",
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 12
  },
  empty: {
    textAlign: "center",
    color: "#94A3B8",
    paddingVertical: 40,
    fontSize: 14
  }
});