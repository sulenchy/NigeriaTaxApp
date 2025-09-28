import React from "react";
import { View, Text, StyleSheet, Dimensions, ScrollView } from "react-native";
import { PieChart } from "react-native-chart-kit";

function calculateTax(inputs) {
  const { salary, pension, nhf, insurance, nhis } = inputs;

  // Reliefs
  const CRA = 200000 + 0.2 * salary;
  const totalReliefs = CRA + pension + nhf + insurance + nhis;

  // Taxable income
  const taxable = Math.max(salary - totalReliefs, 0);

  // PIT bands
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

export default function ResultScreen({ route }) {
  const { inputs } = route.params;
  const result = calculateTax(inputs);

  const chartData = [
    {
      name: "Net Income",
      amount: result.net,
      color: "#4CAF50",
      legendFontColor: "#333",
      legendFontSize: 14,
    },
    {
      name: "Tax",
      amount: result.tax,
      color: "#F44336",
      legendFontColor: "#333",
      legendFontSize: 14,
    },
    {
      name: "Reliefs",
      amount: result.reliefs,
      color: "#2196F3",
      legendFontColor: "#333",
      legendFontSize: 14,
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Tax Results</Text>
      <Text>Gross Income: ₦{result.gross.toFixed(2)}</Text>
      <Text>Total Reliefs: ₦{result.reliefs.toFixed(2)}</Text>
      <Text>Taxable Income: ₦{result.taxable.toFixed(2)}</Text>
      <Text>Annual Tax: ₦{result.tax.toFixed(2)}</Text>
      <Text>Monthly PAYE: ₦{result.monthly.toFixed(2)}</Text>
      <Text>Net Income: ₦{result.net.toFixed(2)}</Text>

      <Text style={styles.chartTitle}>Income Breakdown</Text>
      <PieChart
        data={chartData}
        width={Dimensions.get("window").width - 20}
        height={220}
        chartConfig={{
          color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
        }}
        accessor="amount"
        backgroundColor="transparent"
        paddingLeft="15"
        absolute
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, marginBottom: 15, textAlign: "center" },
  chartTitle: { marginTop: 20, fontSize: 18, textAlign: "center", fontWeight: "bold" },
});
