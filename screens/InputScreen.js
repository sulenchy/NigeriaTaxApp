import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { testProfiles } from "../data/testProfiles";

export default function InputScreen({ navigation }) {
  const [inputs, setInputs] = useState({
    salary: "",
    pension: "",
    nhf: "",
    insurance: "",
    nhis: "",
  });

  const [selectedProfile, setSelectedProfile] = useState("");

  const handleChange = (key, value) => {
    setInputs({ ...inputs, [key]: value });
  };

  const applyProfile = (profileId) => {
    const profile = testProfiles.find((p) => p.id === profileId);
    if (profile) {
      setInputs(profile.inputs);
      setSelectedProfile(profileId);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Enter Your Details</Text>

      <Text style={styles.subtitle}>Quick Test Profiles</Text>
      <Picker
        selectedValue={selectedProfile}
        style={styles.picker}
        onValueChange={(itemValue) => applyProfile(itemValue)}
      >
        <Picker.Item label="-- Select a Test Profile --" value="" />
        {testProfiles.map((profile) => (
          <Picker.Item key={profile.id} label={profile.name} value={profile.id} />
        ))}
      </Picker>

      <Text>Annual Salary</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={inputs.salary.toString()}
        onChangeText={(val) => handleChange("salary", Number(val))}
      />

      <Text>Pension Contribution</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={inputs.pension.toString()}
        onChangeText={(val) => handleChange("pension", Number(val))}
      />

      <Text>NHF Contribution</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={inputs.nhf.toString()}
        onChangeText={(val) => handleChange("nhf", Number(val))}
      />

      <Text>Insurance Premium</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={inputs.insurance.toString()}
        onChangeText={(val) => handleChange("insurance", Number(val))}
      />

      <Text>NHIS Contribution</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={inputs.nhis.toString()}
        onChangeText={(val) => handleChange("nhis", Number(val))}
      />

      <Button
        title="Calculate Tax"
        onPress={() => navigation.navigate("Result", { inputs })}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, marginBottom: 15, textAlign: "center" },
  subtitle: { marginTop: 10, fontSize: 16, fontWeight: "bold" },
  picker: { height: 50, width: "100%", marginVertical: 10 },
  input: { borderWidth: 1, padding: 10, marginVertical: 5, borderRadius: 5 },
});
