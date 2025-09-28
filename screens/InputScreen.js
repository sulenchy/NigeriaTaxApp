// screens/InputScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { mockProfiles } from '../data/mockProfiles';

const InputScreen = ({ navigation }) => {
  const [inputs, setInputs] = useState({
    salary: '',
    pension: '',
    nhf: '',
    insurance: '',
    nhis: '',
  });

  const [selectedProfile, setSelectedProfile] = useState('');

  const handleChange = (key, value) => {
    setInputs({ ...inputs, [key]: value });
  };

  const applyProfile = (profileId) => {
    if (!profileId) {
      setInputs({ salary: '', pension: '', nhf: '', insurance: '', nhis: '' });
      setSelectedProfile('');
      return;
    }
    const profile = mockProfiles.find((p) => p.id === profileId);
    if (profile) {
      // Convert numbers to strings for TextInput
      const stringInputs = Object.entries(profile.inputs).reduce(
        (acc, [key, value]) => {
          acc[key] = String(value);
          return acc;
        },
        {}
      );
      setInputs(stringInputs);
      setSelectedProfile(profileId);
    }
  };

  const handleCalculate = () => {
    // Convert string inputs to numbers for calculation
    const numericInputs = Object.entries(inputs).reduce(
      (acc, [key, value]) => {
        acc[key] = parseFloat(value) || 0;
        return acc;
      },
      {}
    );
    navigation.navigate('Results', { inputs: numericInputs });
  };

  const InputField = ({ label, value, onChangeText, keyboardType = 'numeric' }) => (
    <View style={styles.inputGroup}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={styles.input}
        keyboardType={keyboardType}
        value={value}
        onChangeText={onChangeText}
        placeholder="0"
        placeholderTextColor="#999"
      />
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Enter Your Details</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Quick Test Profiles</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={selectedProfile}
              style={styles.picker}
              onValueChange={(itemValue) => applyProfile(itemValue)}
            >
              <Picker.Item label="-- Select a Profile --" value="" />
              {mockProfiles.map((profile) => (
                <Picker.Item
                  key={profile.id}
                  label={profile.name}
                  value={profile.id}
                />
              ))}
            </Picker>
          </View>
        </View>

        <View style={styles.card}>
          <InputField
            label="Annual Salary (₦)"
            value={inputs.salary}
            onChangeText={(val) => handleChange('salary', val)}
          />
          <InputField
            label="Voluntary Pension Contribution (₦)"
            value={inputs.pension}
            onChangeText={(val) => handleChange('pension', val)}
          />
          <InputField
            label="NHF Contribution (₦)"
            value={inputs.nhf}
            onChangeText={(val) => handleChange('nhf', val)}
          />
          <InputField
            label="Life Insurance Premium (₦)"
            value={inputs.insurance}
            onChangeText={(val) => handleChange('insurance', val)}
          />
          <InputField
            label="NHIS Contribution (₦)"
            value={inputs.nhis}
            onChangeText={(val) => handleChange('nhis', val)}
          />
        </View>

        <TouchableOpacity style={styles.button} onPress={handleCalculate}>
          <Text style={styles.buttonText}>Calculate Tax</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: 20,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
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
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#005600',
    marginBottom: 10,
  },
  pickerContainer: {
    backgroundColor: '#F5F5F5',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    overflow: 'hidden', // This is important for borderRadius on Android
  },
  picker: {
    width: '100%',
    height: Platform.OS === 'ios' ? 120 : 50,
  },
  inputGroup: {
    marginBottom: 15,
  },
  label: {
    fontSize: 15,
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

export default InputScreen;