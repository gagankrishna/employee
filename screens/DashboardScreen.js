import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Pressable,
  Alert,
} from "react-native";
import { useState, useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";

const STORAGE_KEY = "employees";

const sortByName = (list) =>
  [...list].sort((a, b) => a.name.localeCompare(b.name));

export default function DashboardScreen({ navigation }) {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedIds, setSelectedIds] = useState([]);
  const [deleteMode, setDeleteMode] = useState(false);

  useFocusEffect(
    useCallback(() => {
      const saved = localStorage.getItem(STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      setEmployees(sortByName(parsed));
      setSelectedIds([]);
      setDeleteMode(false);
    }, [])
  );

  const toggleDeleteMode = () => {
    setDeleteMode((p) => !p);
    setSelectedIds([]);
  };

  const toggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev, id]
    );
  };

  const selectAll = () => {
    if (selectedIds.length === employees.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(employees.map((e) => e.id));
    }
  };

  const deleteSelected = () => {
    if (selectedIds.length === 0) {
      Alert.alert("No employees selected");
      return;
    }

    if (!window.confirm("Delete selected employees?")) return;

    const updated = sortByName(
      employees.filter((e) => !selectedIds.includes(e.id))
    );

    setEmployees(updated);
    setSelectedIds([]);
    setDeleteMode(false);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const filtered =
    search.trim() === ""
      ? employees
      : employees.filter((e) =>
          e.name.toLowerCase().includes(search.toLowerCase())
        );

  const renderItem = ({ item }) => {
    const checked = selectedIds.includes(item.id);

    return (
      <View style={styles.card}>
        {deleteMode && (
          <Pressable
            style={styles.checkbox}
            onPress={() => toggleSelect(item.id)}
          >
            <Text>{checked ? "✔️" : "⬜"}</Text>
          </Pressable>
        )}

        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{item.name}</Text>
          <Text>{item.jobTitle}</Text>
          <Text>{item.department}</Text>
          <Text>📞 {item.phone}</Text>
          <Text>✉️ {item.email}</Text>
        </View>

        {!deleteMode && (
          <Text
            style={styles.edit}
            onPress={() =>
              navigation.navigate("Add", { employee: item })
            }
          >
            Edit
          </Text>
        )}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <Text style={styles.header}>Employee Details</Text>

        <View style={styles.rightActions}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search"
            value={search}
            onChangeText={setSearch}
          />

          <TouchableOpacity
            style={styles.addButton}
            onPress={() => navigation.navigate("Add")}
          >
            <Text style={styles.addButtonText}>+ Add</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.deleteModeBtn}
            onPress={toggleDeleteMode}
          >
            <Text style={styles.deleteModeText}>
              {deleteMode ? "Cancel" : "Delete"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {deleteMode && (
        <View style={styles.bulkBar}>
          <Pressable onPress={selectAll}>
            <Text style={styles.bulkText}>
              {selectedIds.length === employees.length
                ? "Unselect All"
                : "Select All"}
            </Text>
          </Pressable>

          <Pressable onPress={deleteSelected}>
            <Text style={styles.bulkDelete}>
              Delete Selected ({selectedIds.length})
            </Text>
          </Pressable>
        </View>
      )}

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />
    </View>
  );
}

/* ✅ STYLES — DO NOT DELETE */
const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f2f4f7" },

  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
    alignItems: "center",
  },

  header: { fontSize: 20, fontWeight: "600" },

  rightActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  searchInput: {
    backgroundColor: "#fff",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    width: 180,
    borderWidth: 1,
  },

  addButton: {
    backgroundColor: "#1e90ff",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 6,
  },

  addButtonText: { color: "#fff", fontWeight: "600" },

  deleteModeBtn: {
    backgroundColor: "red",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },

  deleteModeText: { color: "#fff", fontWeight: "600" },

  bulkBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  bulkText: { color: "#1e90ff", fontWeight: "600" },

  bulkDelete: { color: "red", fontWeight: "600" },

  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: "center",
  },

  checkbox: { marginRight: 10 },

  name: { fontSize: 16, fontWeight: "600" },

  edit: { color: "#1e90ff", fontWeight: "600" },
});