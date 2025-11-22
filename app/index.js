import React, { useState } from "react";
import {
    Alert,
    Button,
    ImageBackground,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

import { router } from "expo-router";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../config";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      Alert.alert("Success", "Login Successful!");

      router.push("/Home"); // go to Home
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
        <Text style={styles.label}>Mail ID</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholder="Enter your mail ID"
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          placeholder="Enter your password"
          secureTextEntry
        />

        <Button title="Login" onPress={handleLogin} />

        <TouchableOpacity onPress={() => router.push("/signup")}>
          <Text style={styles.signupText}>New user? Create an account</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, justifyContent: "center" },
  container: {
    backgroundColor: "rgba(255,255,255,0.8)",
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 10,
  },
  label: { fontSize: 18, marginBottom: 8, fontWeight: "bold" },
  input: {
    height: 40,
    borderColor: "#ccc",
    borderWidth: 1,
    marginBottom: 16,
    paddingHorizontal: 8,
    backgroundColor: "#fff",
  },
  signupText: {
    marginTop: 16,
    color: "#007BFF",
    textAlign: "center",
  },
});
