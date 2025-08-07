import { Image, Platform, StyleSheet, Text, View, ScrollView, Alert, ToastAndroid } from 'react-native';
import Constants from 'expo-constants';
import DashboardScreen from "./DashboardScreen";

const Main = () => {
    return (
        <View 
            style={{ 
                flex: 1,
                paddingTop: Platform.OS === "ios" ? 0 : Constants.statusBarHeight,
            }}
        >
            <DashboardScreen />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        margin: 10
    }
})

export default Main;