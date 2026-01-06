import React, { useState } from "react";
import { View, ScrollView, StyleSheet } from "react-native";
import CalendarComponent from "@/components/calendar";
import TasksList from "@/components/task";
import AddTaskModal from "@/components/task/Modal";

export default function Index() {
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <CalendarComponent />

        <TasksList
          selectedDate="2026-01-06"
          tasks={[]}
          onAddPress={() => setModalVisible(true)}
        />
      </ScrollView>

      <AddTaskModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#F9FAFB",
  },
  content: {
    padding: 20,
    paddingBottom: 100,
  },
});