import { ScrollView, StyleSheet, Text, View } from "react-native";

const notes = [
  "Belajar React Native",
  "Mengerjakan tugas mobile",
  "Membuat UI sederhana",
  "Belajar ScrollView",
  "Memahami component",
  "Belajar Flexbox",
  "Membuat aplikasi 2 halaman",
  "Belajar Expo",
  "Membuat tampilan menarik",
  "Menyelesaikan tugas kuliah",
  "Belajar navigation",
  "Mencoba fitur baru",
  "Meningkatkan skill coding",
  "Belajar debugging",
  "Membaca dokumentasi",
];

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>📘 My Notes</Text>

      <ScrollView showsVerticalScrollIndicator={false}>
        {notes.map((item, index) => (
          <View key={index} style={styles.card}>
            <Text style={styles.title}>Catatan {index + 1}</Text>
            <Text style={styles.text}>{item}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f4f7",
    padding: 16,
  },
  header: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 15,
  },
  card: {
    backgroundColor: "#ffffff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 3,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 5,
  },
  text: {
    color: "#555",
  },
});
