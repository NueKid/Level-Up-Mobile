import { Image, Platform, StyleSheet, Text, View, ScrollView, Alert, ToastAndroid } from 'react-native';
import Constants from 'expo-constants';
import { createStackNavigator } from '@react-navigation/stack';
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItemList,
} from "@react-navigation/drawer";
import { Icon } from 'react-native-elements';
import { getFocusedRouteNameFromRoute } from '@react-navigation/native';
import DashboardScreen from "./DashboardScreen";
import MajorGoalsScreen from './MajorGoalsScreen';
import Dashboard from './DashboardScreen';

const Drawer = createDrawerNavigator();

const screenOptions = {
    headerTintColor: '#fff',
    headerStyle: { backgroundColor: 'blue' },
};

const DashboardNavigator = () => {
    const Stack = createStackNavigator();
    return (
        <Stack.Navigator screenOptions={screenOptions}>
            <Stack.Screen
                name='Dashboard'
                component={DashboardScreen}
                options={({ navigation }) => ({
                    title: 'Dashboard',
                    headerLeft: () => (
                        <Icon 
                            name='dashboard'
                            type='font-awesome'
                            iconStyle={styles.stackIcon}
                            onPress={() => navigation.toggleDrawer()}
                        />
                    ),
                })}
            />
        </Stack.Navigator>
    );
};

const MajorGoalNavigator = () => {
    const Stack = createStackNavigator();
    return (
        <Stack.Navigator screenOptions={screenOptions}>
            <Stack.Screen 
                name='MajorGoals'
                component={MajorGoalsScreen}
                options={({ navigation }) => ({
                    title: 'Major Goals',
                    headerLeft: () => (
                        <Icon
                            name='bullseye'
                            type='font-awesome'
                            iconStyle={styles.stackIcon}
                            onPress={() => navigation.toggleDrawer()}
                        />
                    ),
                })}
            />
        </Stack.Navigator>
    );
};

const DrawerContent = (props) => (
    <DrawerContentScrollView {...props}>
        <View style={styles.drawerHeader}>
            <View style={{ felx: 2 }}>
                <Text style={styles.drawerHeaderText}>Level-Up</Text>
            </View>
        </View>
        <DrawerItemList {...props} labelStyle={{ fontWeight: 'bold' }} />
    </DrawerContentScrollView>
)

const Main = () => {
    return (
        <View 
            style={{ 
                flex: 1,
                paddingTop: Platform.OS === "ios" ? 0 : Constants.statusBarHeight,
            }}
        >
            <Drawer.Navigator
                initialRouteName='DashboardNav'
                drawerContent={DrawerContent}
                screenOptions={{
                    drawerStyle: {backgroundColor: "#CEC8FF" },
                    headerShown: true,
                }}
            >
                <Drawer.Screen
                    name="DashboardNav"
                    component={DashboardNavigator}
                    options={{
                        title: "Dashboard",
                        headerShown: false,
                        drawerIcon: ({ color }) => (
                        <Icon
                            name="dashboard"
                            type="font-awesome"
                            size={24}
                            iconStyle={{ width: 24 }}
                            color={color}
                        />
                        ),
                    }}
                />
                <Drawer.Screen
                    name="MajorGoalNav"
                    component={MajorGoalNavigator}
                    options={{
                        title: "Major Goals",
                        headerShown: false,
                        drawerIcon: ({ color }) => (
                        <Icon
                            name="bullseye"
                            type="font-awesome"
                            size={24}
                            iconStyle={{ width: 24 }}
                            color={color}
                        />
                        ),
                    }}
                />
            </Drawer.Navigator>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        margin: 10
    },
    drawerHeader: {
        backgroundColor: "blue",
        height: 140,
        alignItems: "center",
        justifyContent: "center",
        flex: 1,
        flexDirection: "row",
    },
    drawerHeaderText: {
        color: "#fff",
        fontSize: 24,
        fontWeight: "bold",
    },
    drawerImage: {
        margin: 10,
        height: 60,
        width: 60,
    },
    stackIcon: {
        marginLeft: 10,
        color: "#fff",
        fontSize: 24,
    },
})

export default Main;