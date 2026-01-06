import React, { useState } from "react";
import { View } from "react-native";
import { Calendar } from "react-native-calendars";
import { styles } from "./styles";

export default function CalendarComponent() {

  const today = new Date().toISOString().split("T")[0];
  const [selected, setSelected] = useState(today);


  return (
    <View style={styles.container}>
      <Calendar
        current={today}
        onDayPress={(day) => setSelected(day.dateString)}
        markedDates={{[selected]: {selected: true, selectedColor: "#4f46e5"}}}
        theme={{
          textSectionTitleColor: "#6b7280",
          selectedDayBackgroundColor: "#4f46e5",
          selectedDayTextColor: "#ffffff",
          todayTextColor: "#4f46e5",
          arrowColor: "#4f46e5",
          textDayFontWeight: "400",
          textMonthFontWeight: "bold",
          textDayHeaderFontWeight: "600",
          textDayFontSize: 14,
          textMonthFontSize: 18,
          textDayHeaderFontSize: 12,
        }}
        style={styles.calendar}
      />
    </View>
  );
}