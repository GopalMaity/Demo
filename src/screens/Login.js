import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image } from "react-native";
import colors from "../styles/colors";
import { findUser } from "../utils/storage";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    const user = await findUser(email, password);
    if (user) {
      alert("Login successful!");
      navigation.navigate("Home", { currentUser: user.email });
    } else {
      alert("Invalid email or password");
    }
  };

  return (
    <View style={styles.container}>
          <Image
        source={{ uri: "https://www.mahetechnologies.co.uk/wp-content/uploads/2025/05/cropped-mahe-logo.jpg" }}
        style={styles.logo}
        resizeMode="contain"
      />
      <Text style={styles.title}>Login</Text>
      <TextInput placeholder="Email" placeholderTextColor="#888" style={styles.input} value={email} onChangeText={setEmail} />
      <TextInput placeholder="Password"  placeholderTextColor="#888" secureTextEntry style={styles.input} value={password} onChangeText={setPassword} />
      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate("Signup")}>
        <Text style={styles.link}>Don’t have an account? Sign Up</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, justifyContent: "center", padding: 20 },
  logo: {
    width: 150,
    height: 80,
    alignSelf: "center",
    marginBottom: 20,
  },
  title: { fontSize: 24, color: "black", fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 10, marginBottom: 15, borderRadius: 5, color: "black" },
  button: { backgroundColor: colors.primary, padding: 15, borderRadius: 5 },
  buttonText: { color: "white", textAlign: "center", fontWeight: "bold" },
  link: { marginTop: 15, color: colors.primary, textAlign: "center" },
});
