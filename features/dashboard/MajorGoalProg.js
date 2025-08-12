import { View, Text, StyleSheet, Dimensions } from "react-native";
import { Card } from 'react-native-elements';
import * as Progress from 'react-native-progress';

const MajorGoalProg = () => {
    return (
        <Card>
            <Text style={{ textAlign: 'center', fontSize: 16, marginBottom: 10 }}>Major Goals Progress</Text>
            <Card.Divider />
            <View style={{ backgroundColor: '#fff', borderRadius: 10 }}>
                <Text>Lose 20 Lbs</Text>
                <Progress.Bar progress={0.3} width={300} style={styles.progressBar}/>
                <Text>Land $1MM in Sales</Text>
                <Progress.Bar progress={0.6} width={300} style={styles.progressBar}/>
                <Text>Learn to Kick Flip</Text>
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

export default MajorGoalProg;