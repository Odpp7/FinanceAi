import { StyleSheet, Dimensions } from "react-native";

const { width } = Dimensions.get("window");

export const styles = StyleSheet.create({
  container: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 20,
    shadowOpacity: 0.1,
    shadowRadius: 8,
    width: width * 0.80, 
    height: 390,
    justifyContent: "center",
    
  },
  calendar: {
    borderRadius: 12,
  }
});