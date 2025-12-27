import { StyleSheet, Text, TouchableOpacity } from 'react-native';

const Button = ({ title, onPress, variant = 'primary' }) => {
    const buttonStyle = variant === 'secondary' ? styles.secondaryButton : styles.primaryButton;
    const textStyle = variant === 'secondary' ? styles.secondaryText : styles.primaryText;

    return (
        <TouchableOpacity style={[styles.button, buttonStyle]} onPress={onPress}>
            <Text style={[styles.text, textStyle]}>{title}</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        padding: 12,
        borderRadius: 8,
        alignItems: 'center',
        marginVertical: 8,
    },
    primaryButton: {
        backgroundColor: '#007AFF',
    },
    secondaryButton: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: '#007AFF',
    },
    text: {
        fontSize: 16,
        fontWeight: '600',
    },
    primaryText: {
        color: 'white',
    },
    secondaryText: {
        color: '#007AFF',
    },
});

export default Button;