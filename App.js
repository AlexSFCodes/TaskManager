import { StatusBar } from 'react-native';
import AppNavigator from './src/AppNavigator';

export default function App() {
    return (
        <>
            <StatusBar barStyle="light-content" backgroundColor="#007AFF" />
            <AppNavigator />
        </>
    );
}
