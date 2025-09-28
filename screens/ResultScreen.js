// screens/ResultScreen.js
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ScrollView,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { PieChart } from 'react-native-chart-kit';

// The tax calculation logic remains the same.
function calculateTax(inputs) {
  const { salary, pension, nhf, insurance, nhis } = inputs;
  const CRA = 200000 + 0.2 * salary;
  const totalReliefs = CRA + pension + nhf + insurance + nhis;
  const taxable = Math.max(salary - totalReliefs, 0);

  let remaining = taxable;
  let tax = 0;
  const bands = [
    { limit: 300000, rate: 0.07 },
    { limit: 300000, rate: 0.11 },
    { limit: 500000, rate: 0.15 },
    { limit: 500000, rate: 0.19 },
    { limit: 1600000, rate: 0.21 },
    { limit: Infinity, rate: 0.24 },
  ];

  for (const band of bands) {
    if (remaining <= 0) break;
    const amount = Math.min(remaining, band.limit);
    tax += amount * band.rate;
    remaining -= amount;
  }

  return {
    gross: salary,
    reliefs: totalReliefs,
    taxable,
    tax,
    monthly: tax / 12,
    net: salary - tax,
  };
}

const ResultScreen = ({ route, navigation }) => {
  const { inputs } = route.params;
  const result = calculateTax(inputs);

  const formatCurrency = (value) => {
    return `₦${value.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}`;
  };

  const chartData = [
    {
      name: 'Net Income',
      amount: result.net > 0 ? result.net : 0,
      color: '#008751', // Nigerian Green
      legendFontColor: '#333',
      legendFontSize: 14,
    },
    {
      name: 'Annual Tax',
      amount: result.tax > 0 ? result.tax : 0,
      color: '#F44336', // A contrasting red for tax
      legendFontColor: '#333',
      legendFontSize: 14,
    },
    {
      name: 'Total Reliefs',
      amount: result.reliefs > 0 ? result.reliefs : 0,
      color: '#2E7D32', // A darker green
      legendFontColor: '#333',
      legendFontSize: 14,
    },
  ];

  const ResultRow = ({ label, value }) => (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Tax Breakdown</Text>
      </View>

      <View style={styles.card}>
        <ResultRow label="Gross Annual Income" value={formatCurrency(result.gross)} />
        <ResultRow label="Total Reliefs" value={formatCurrency(result.reliefs)} />
        <ResultRow label="Taxable Income" value={formatCurrency(result.taxable)} />
        <View style={styles.separator} />
        <ResultRow label="Annual Tax (PAYE)" value={formatCurrency(result.tax)} />
        <ResultRow label="Monthly Tax (PAYE)" value={formatCurrency(result.monthly)} />
        <View style={styles.separator} />
        <View style={[styles.row, styles.netIncomeRow]}>
          <Text style={[styles.rowLabel, styles.netIncomeText]}>Net Annual Income</Text>
          <Text style={[styles.rowValue, styles.netIncomeText]}>{formatCurrency(result.net)}</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.chartTitle}>Income Distribution</Text>
        <PieChart
          data={chartData}
          width={Dimensions.get('window').width - 80} // Adjust width for padding
          height={220}
          chartConfig={{
            color: (opacity = 1) => `rgba(0, 86, 0, ${opacity})`,
          }}
          accessor="amount"
          backgroundColor="transparent"
          paddingLeft="15"
          absolute
        />
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.buttonText}>Calculate Again</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: 20,
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#005600',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 20,
    marginHorizontal: 20,
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 3,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  rowLabel: {
    fontSize: 16,
    color: '#555',
  },
  rowValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  separator: {
    height: 1,
    backgroundColor: '#E0E0E0',
    marginVertical: 10,
  },
  netIncomeRow: {
    backgroundColor: '#E8F5E9', // Light green background
    padding: 10,
    borderRadius: 5,
    marginTop: 5,
  },
  netIncomeText: {
    color: '#005600',
    fontWeight: 'bold',
    fontSize: 18,
  },
  chartTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#005600',
    textAlign: 'center',
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#008751',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    margin: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default ResultScreen;