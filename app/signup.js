import React, { useState } from "react";
import {
    Alert,
    Button,
    ImageBackground,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

import { Picker } from "@react-native-picker/picker";
import { router } from "expo-router";
import { auth, db } from "../config";

import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

export default function SignUp() {
  const [username, setUsername] = useState("");
  const [mailID, setMailID] = useState("");
  const [password, setPassword] = useState("");

  // NEW: Role + optional roll number
  const [role, setRole] = useState("staff");
  const [rollNo, setRollNo] = useState("");

  const handleSignUp = async () => {
    // Validation
    if (!username || !mailID || !password) {
      Alert.alert("Error", "Please fill all required fields");
      return;
    }

    if (role === "student" && !rollNo) {
      Alert.alert("Error", "Please enter Roll Number for student");
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        mailID,
        password
      );
      const user = userCredential.user;

      // Save user data in Firestore
      await setDoc(doc(db, "users", user.uid), {
        username,
        mailID,
        role,
        rollNo: role === "student" ? rollNo : null,
      });

      Alert.alert("Success", "User created successfully!");

      // Go to Login after success
      router.push("/login");

    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  return (
    <ImageBackground
      source={require("../assets/TCE.jpeg")}
      style={styles.background}
    >
      <View style={styles.container}>

        <Text style={styles.label}>Username</Text>
        <TextInput
          style={styles.input}
          value={username}
          onChangeText={setUsername}
          placeholder="Enter your username"
        />

        <Text style={styles.label}>Mail ID</Text>
        <TextInput
          style={styles.input}
          value={mailID}
          onChangeText={setMailID}
          placeholder="Enter your mail ID"
          keyboardType="email-address"
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          placeholder="Enter your password"
          secureTextEntry
        />

        {/* ROLE DROPDOWN */}
        <Text style={styles.label}>Select Role</Text>
        <Picker
          selectedValue={role}
          style={styles.picker}
          onValueChange={(itemValue) => setRole(itemValue)}
        >
          <Picker.Item label="Staff" value="staff" />
          <Picker.Item label="Student" value="student" />
        </Picker>

        {/* If role is student, show roll number */}
        {role === "student" && (
          <>
            <Text style={styles.label}>Roll Number</Text>
            <TextInput
              style={styles.input}
              value={rollNo}
              onChangeText={setRollNo}
              placeholder="Enter Roll Number"
            />
          </>
        )}

        <Button title="Sign Up" onPress={handleSignUp} />

      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, justifyContent: "center" },
  container: {
    backgroundColor: "rgba(255,255,255,0.8)",
    padding: 20,
    marginHorizontal: 20,
    borderRadius: 10,
  },
  label: {
    fontSize: 18,
    marginBottom: 8,
    fontWeight: "bold",
  },
  input: {
    height: 40,
    borderColor: "#ccc",
    borderWidth: 1,
    marginBottom: 16,
    paddingHorizontal: 8,
    backgroundColor: "#fff",
  },
  picker: {
    height: 50,
    backgroundColor: "#fff",
    marginBottom: 16,
    borderColor: "#ccc",
    borderWidth: 1,
  },
});
