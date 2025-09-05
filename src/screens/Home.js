import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from "react-native";
import { getUsers } from "../utils/storage";
import colors from "../styles/colors";

export default function HomeScreen({ route, navigation }) {
  const [users, setUsers] = useState([]);
  const currentUser = route.params?.currentUser;

  useEffect(() => {
    const loadUsers = async () => {
      const allUsers = await getUsers();
      setUsers(allUsers);
    };
    loadUsers();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Registered Users</Text>
      <FlatList
        data={users}
        keyExtractor={(item) => item.email}
        renderItem={({ item }) => (
          <View style={[styles.userItem, item.email === currentUser && styles.currentUser]}>
            <Text style={styles.userText}>
              {item.email} {item.email === currentUser ? "(You)" : ""}
            </Text>
          </View>
        )}
      />
      <TouchableOpacity
        style={styles.logoutButton}
        onPress={() => navigation.navigate("Login")}
      >
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  userItem: { padding: 15, borderBottomWidth: 1, borderBottomColor: "#ccc" },
  currentUser: { backgroundColor: "#e6f7ff" },
  userText: { fontSize: 16 },
  logoutButton: { marginTop: 20, backgroundColor: colors.danger, padding: 15, borderRadius: 5 },
  logoutText: { color: "white", textAlign: "center", fontWeight: "bold" },
});
