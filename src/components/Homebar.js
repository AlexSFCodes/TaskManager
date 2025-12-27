import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const Homebar = ({ title, onMenuPress }) => {
    return (
        <View style={styles.container}>
            <TouchableOpacity onPress={onMenuPress} style={styles.menuButton}>
                <Ionicons name="menu" size={24} color="white" />
            </TouchableOpacity>

            <Text style={styles.title}>{title}</Text>

            <View style={styles.rightIcons}>
                <TouchableOpacity style={styles.iconButton}>
                    <Ionicons name="search" size={22} color="white" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.iconButton}>
                    <Ionicons name="notifications" size={22} color="white" />
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#007AFF',
        paddingHorizontal: 16,
        paddingVertical: 12,
        height: 60,
    },
    menuButton: {
        padding: 5,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'white',
        flex: 1,
        marginLeft: 15,
    },
    rightIcons: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconButton: {
        padding: 5,
        marginLeft: 15,
    },
});

export default Homebar;