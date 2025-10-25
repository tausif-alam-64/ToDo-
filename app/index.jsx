import { ActivityIndicator, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import PostItImage from "@/assets/images/post-it.png";
import { useRouter } from "expo-router";
import { useAuth } from "@/contexts/AuthContext";
import { useEffect } from "react";

export default function Index() {
  const router = useRouter();
  const {user, loading} = useAuth();

  useEffect(() => {
    if(!loading && user){
      router.replace("./notes");
    }
  }, [user, loading]);

  if(loading){
    return (
      <View style={styles.centeredContainter}>
        <ActivityIndicator size="large" color="#007bff" />
      </View>
    )
  }
  return (
    <View style={styles.container}>
      <Image source={PostItImage} style={styles.image} />
      <Text style={styles.title}>Welcome To Notes App</Text>
      <Text style={styles.subTitle}>Capture your throughts anytime, anywhere.</Text>
      
      <TouchableOpacity onPress={() => router.push("./notes")} style={styles.button}>
        <Text style={styles.buttonText}>
          Get Started
        </Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f8f9fa"
  },
  image : {
    width: 100,
    height: 100,
    marginBottom: 20,
    borderRadius: 10
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#333",
  },
  subTitle: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginBottom: 20
  },
  button: {
    backgroundColor: "#007bff",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
    alignItems: "center"
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold"
  },
  centeredContainter: {
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
  },
});
