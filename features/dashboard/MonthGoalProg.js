import { View, Text, StyleSheet, Dimensions } from "react-native";
import { Card } from 'react-native-elements';
import * as Progress from 'react-native-progress';

const MonthGoalProg = () => {
    return (
        <Card>
            <Text style={{ textAlign: 'center', fontSize: 16, marginBottom: 10 }}>Monthly Goals Progress</Text>
            <Card.Divider />
            <View style={{ backgroundColor: '#fff', borderRadius: 10 }}>
                <Text>Fix Diet</Text>
                <Progress.Bar progress={0.3} width={300} style={styles.progressBar}/>
                <Text>Land a new client</Text>
                <Progress.Bar progress={0.6} width={300} style={styles.progressBar}/>
                <Text>Become a Finance Master</Text>
                <Progress.Bar progress={0.4} width={300} style={styles.progressBar}/>
            </View>
        </Card>
    )
}

const styles = StyleSheet.create ({
    progressBar: {
        marginBottom: 6,
    }
})

export default MonthGoalProg;