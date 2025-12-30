import { useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import Button from '../components/Button';
import Homebar from '../components/Homebar';

const TasksScreen = ({ navigation }) => {
    const [tasks, setTasks] = useState([
        { id: '1', title: 'Diseñar UI', completed: false, priority: 'alta' },
        { id: '2', title: 'Revisar código', completed: true, priority: 'media' },
        { id: '3', title: 'Documentar proyecto', completed: false, priority: 'baja' },
        { id: '4', title: 'Reunión equipo', completed: false, priority: 'alta' },
        { id: '5', title: 'Actualizar dependencias', completed: true, priority: 'media' },
    ]);

    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'alta': return '#E74C3C';
            case 'media': return '#F39C12';
            case 'baja': return '#2ECC71';
            default: return '#7F8C8D';
        }
    };

    const toggleTask = (id) => {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        ));
    };

    const renderTask = ({ item }) => (
        <View style={styles.taskItem}>
            <View style={styles.taskInfo}>
                <Text style={[styles.taskTitle, item.completed && styles.completedTask]}>
                    {item.title}
                </Text>
                <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor(item.priority) }]}>
                    <Text style={styles.priorityText}>{item.priority}</Text>
                </View>
            </View>
            <Button
                title={item.completed ? "Desmarcar" : "Completar"}
                variant={item.completed ? "secondary" : "primary"}
                onPress={() => toggleTask(item.id)}
            />
        </View>
    );

    return (
        <View style={styles.container}>
            <Homebar
                title="Mis Tareas"
                onMenuPress={() => navigation.goBack()}
            />

            <View style={styles.content}>
                <View style={styles.header}>
                    <Text style={styles.sectionTitle}>Lista de Tareas ({tasks.length})</Text>
                    <Button
                        title="+ Nueva"
                        onPress={() => alert('Añadir nueva tarea')}
                    />
                </View>

                <View style={styles.filterContainer}>
                    <Text style={styles.filterTitle}>Filtrar por:</Text>
                    <View style={styles.filterButtons}>
                        <Button title="Todas" variant="secondary" />
                        <Button title="Pendientes" variant="secondary" />
                        <Button title="Completadas" variant="secondary" />
                    </View>
                </View>

                <FlatList
                    data={tasks}
                    renderItem={renderTask}
                    keyExtractor={item => item.id}
                    style={styles.taskList}
                />

                <View style={styles.summary}>
                    <Text style={styles.summaryText}>
                        Completadas: {tasks.filter(t => t.completed).length} de {tasks.length}
                    </Text>
                    <Text style={styles.summaryText}>
                        Pendientes: {tasks.filter(t => !t.completed).length}
                    </Text>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5',
    },
    content: {
        flex: 1,
        padding: 20,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#2C3E50',
    },
    filterContainer: {
        marginBottom: 20,
    },
    filterTitle: {
        fontSize: 16,
        color: '#7F8C8D',
        marginBottom: 10,
    },
    filterButtons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    taskList: {
        flex: 1,
    },
    taskItem: {
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 10,
        marginBottom: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
    },
    taskInfo: {
        flex: 1,
    },
    taskTitle: {
        fontSize: 16,
        color: '#2C3E50',
        marginBottom: 5,
    },
    completedTask: {
        textDecorationLine: 'line-through',
        color: '#7F8C8D',
    },
    priorityBadge: {
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 12,
        alignSelf: 'flex-start',
    },
    priorityText: {
        color: 'white',
        fontSize: 12,
        fontWeight: '600',
    },
    summary: {
        marginTop: 20,
        paddingTop: 15,
        borderTopWidth: 1,
        borderTopColor: '#ECF0F1',
    },
    summaryText: {
        fontSize: 14,
        color: '#7F8C8D',
        marginBottom: 5,
    },
});

export default TasksScreen;