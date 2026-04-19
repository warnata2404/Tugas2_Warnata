import { ScrollView, StyleSheet, Text, View } from "react-native";

const details = [
  "React Native adalah framework mobile",
  "ScrollView digunakan untuk scrolling",
  "View adalah container utama",
  "Text digunakan untuk menampilkan teks",
  "Flexbox digunakan untuk layout",
  "Expo memudahkan development",
  "Component bisa reusable",
  "State digunakan untuk data dinamis",
  "Props untuk kirim data antar komponen",
  "Debugging penting dalam coding",
  "UI yang baik meningkatkan UX",
  "Coding harus rapi dan terstruktur",
  "Belajar sedikit demi sedikit",
  "Praktek lebih penting dari teori",
  "Konsisten adalah kunci sukses",
  "Jangan takut error",
  "Terus eksplorasi fitur baru",
  "Gunakan logika yang sederhana",
  "Fokus pada dasar dulu",
  "Pelajari dokumentasi resmi",
];

export default function DetailScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>📄 Detail Materi</Text>

      <ScrollView showsVerticalScrollIndicator={false}>
        {details.map((item, index) => (
          <View key={index} style={styles.card}>
            <Text style={styles.title}>Materi {index + 1}</Text>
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
    backgroundColor: "#e8f0fe",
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
