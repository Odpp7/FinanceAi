import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { styles } from './styles';

export interface Task {
  id: string;
  title: string;
  date: string;
  time: string;
  description: string;
}

interface TasksListProps {
  selectedDate: string;
  tasks: Task[];
  onAddPress: () => void;
}

export default function TasksList({ selectedDate, tasks, onAddPress }: TasksListProps) {
  const tasksForDay = tasks.filter(task => task.date === selectedDate);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Tareas del Día</Text>
        <TouchableOpacity style={styles.addButton} onPress={onAddPress}>
          <Text style={styles.addButtonText}>Añadir</Text>
        </TouchableOpacity>
      </View>

      {tasksForDay.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>📭</Text>
          <Text style={styles.emptyTitle}>No hay tareas</Text>
          <Text style={styles.emptyText}>No tienes tareas para este día</Text>
        </View>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false}>
          {tasksForDay.map(task => (
            <TouchableOpacity key={task.id} style={styles.taskCard}>
              <View style={styles.statusDot} />
              
              <View style={styles.taskContent}>
                <Text style={styles.taskTitle}>{task.title}</Text>
                {task.description ? (
                  <Text style={styles.taskDescription}>{task.description}</Text>
                ) : null}
                
                <View style={styles.timeContainer}>
                  <Text style={styles.taskTime}>{task.time}</Text>
                </View>
              </View>

            </TouchableOpacity>
          ))}
        </ScrollView>
      )}
    </View>
  );
}