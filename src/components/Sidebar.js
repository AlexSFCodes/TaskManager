import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const Sidebar = ({ navigation }) => {
    const menuItems = [
        { title: 'Inicio', screen: 'Home' },
        { title: 'Tareas', screen: 'Tasks' },
        { title: 'Configuración', screen: 'Settings' },
    ];

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.logo}>TaskManager</Text>
            </View>

            <View style={styles.menu}>
                {menuItems.map((item, index) => (
                    <TouchableOpacity
                        key={index}
                        style={styles.menuItem}
                        onPress={() => navigation.navigate(item.screen)}
                    >
                        <Text style={styles.menuText}>{item.title}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            <View style={styles.footer}>
                <Text style={styles.footerText}>Versión 1.0</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: 250,
        backgroundColor: '#2C3E50',
        paddingTop: 50,
    },
    header: {
        padding: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#34495E',
    },
    logo: {
        fontSize: 22,
        fontWeight: 'bold',
        color: 'white',
    },
    menu: {
        padding: 10,
    },
    menuItem: {
        padding: 15,
        borderRadius: 8,
        marginVertical: 5,
    },
    menuText: {
        fontSize: 16,
        color: '#ECF0F1',
    },
    footer: {
        position: 'absolute',
        bottom: 20,
        left: 20,
    },
    footerText: {
        color: '#7F8C8D',
        fontSize: 12,
    },
});

export default Sidebar;