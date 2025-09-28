// screens/CalculatorScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

const CalculatorScreen = ({ navigation }) => {
  const [salary, setSalary] = useState('');
  const [pension, setPension] = useState('');
  const [nhf, setNhf] = useState('');
  const [insurance, setInsurance] = useState('');
  const [nhis, setNhis] = useState('');

  const handleCalculate = () => {
    const inputs = {
      salary: parseFloat(salary) || 0,
      pension: parseFloat(pension) || 0,
      nhf: parseFloat(nhf) || 0,
      insurance: parseFloat(insurance) || 0,
      nhis: parseFloat(nhis) || 0,
    };
    navigation.navigate('Results', { inputs });
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Tax Calculator</Text>
        </View>
        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Annual Salary (₦)</Text>
            <TextInput
              placeholder="e.g., 5000000"
              keyboardType="numeric"
              style={styles.input}
              value={salary}
              onChangeText={setSalary}
            />
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Voluntary Pension Contribution (₦)</Text>
            <TextInput
              placeholder="e.g., 300000"
              keyboardType="numeric"
              style={styles.input}
              value={pension}
              onChangeText={setPension}
            />
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>NHF Contribution (₦)</Text>
            <TextInput
              placeholder="e.g., 50000"
              keyboardType="numeric"
              style={styles.input}
              value={nhf}
              onChangeText={setNhf}
            />
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Life Insurance Premium (₦)</Text>
            <TextInput
              placeholder="e.g., 25000"
              keyboardType="numeric"
              style={styles.input}
              value={insurance}
              onChangeText={setInsurance}
            />
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>NHIS Contribution (₦)</Text>
            <TextInput
              placeholder="e.g., 20000"
              keyboardType="numeric"
              style={styles.input}
              value={nhis}
              onChangeText={setNhis}
            />
          </View>
          <TouchableOpacity style={styles.button} onPress={handleCalculate}>
            <Text style={styles.buttonText}>Calculate Tax</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
  },
  header: {
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#005600', // Dark Green
  },
  form: {
    width: '100%',
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    color: '#333',
    marginBottom: 8,
    fontWeight: '500',
  },
  input: {
    backgroundColor: '#F5F5F5',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 15,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#008751', // Nigerian Green
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 40,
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

export default CalculatorScreen;