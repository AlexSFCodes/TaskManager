import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Button from '../components/Button';
import Homebar from '../components/Homebar';

const HomeScreen = ({ navigation }) => {
    const [sidebarVisible, setSidebarVisible] = useState(false);

    return (
        <View style={styles.container}>
            <Homebar
                title="Inicio"
                onMenuPress={() => setSidebarVisible(!sidebarVisible)}
            />

            <ScrollView style={styles.content}>
                <View style={styles.welcomeSection}>
                    <Text style={styles.welcomeTitle}>¡Bienvenido a TaskManager!</Text>
                    <Text style={styles.welcomeText}>
                        Organiza tus tareas de manera eficiente y nunca olvides nada importante.
                    </Text>
                </View>

                <View style={styles.statsContainer}>
                    <View style={styles.statCard}>
                        <Text style={styles.statNumber}>5</Text>
                        <Text style={styles.statLabel}>Tareas Pendientes</Text>
                    </View>
                    <View style={styles.statCard}>
                        <Text style={styles.statNumber}>12</Text>
                        <Text style={styles.statLabel}>Completadas</Text>
                    </View>
                    <View style={styles.statCard}>
                        <Text style={styles.statNumber}>2</Text>
                        <Text style={styles.statLabel}>En Progreso</Text>
                    </View>
                </View>

                <View style={styles.quickActions}>
                    <Text style={styles.sectionTitle}>Acciones Rápidas</Text>
                    <Button
                        title="Ver Todas las Tareas"
                        onPress={() => navigation.navigate('Tasks')}
                    />
                    <Button
                        title="Nueva Tarea"
                        variant="secondary"
                        onPress={() => alert('Crear nueva tarea')}
                    />
                </View>

                <View style={styles.recentTasks}>
                    <Text style={styles.sectionTitle}>Tareas Recientes</Text>
                    <View style={styles.taskCard}>
                        <Text style={styles.taskTitle}>Reunión con equipo</Text>
                        <Text style={styles.taskTime}>10:00 AM</Text>
                    </View>
                    <View style={styles.taskCard}>
                        <Text style={styles.taskTitle}>Enviar reporte</Text>
                        <Text style={styles.taskTime}>3:00 PM</Text>
                    </View>
                </View>
            </ScrollView>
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
    welcomeSection: {
        backgroundColor: 'white',
        padding: 20,
        borderRadius: 10,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    welcomeTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#2C3E50',
        marginBottom: 10,
    },
    welcomeText: {
        fontSize: 16,
        color: '#7F8C8D',
        lineHeight: 24,
    },
    statsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    statCard: {
        flex: 1,
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 10,
        marginHorizontal: 5,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
    },
    statNumber: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#007AFF',
    },
    statLabel: {
        fontSize: 12,
        color: '#7F8C8D',
        marginTop: 5,
        textAlign: 'center',
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#2C3E50',
        marginBottom: 15,
    },
    quickActions: {
        marginBottom: 30,
    },
    recentTasks: {
        marginBottom: 20,
    },
    taskCard: {
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 8,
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
    taskTitle: {
        fontSize: 16,
        color: '#2C3E50',
    },
    taskTime: {
        fontSize: 14,
        color: '#007AFF',
        fontWeight: '500',
    },
});

export default HomeScreen;