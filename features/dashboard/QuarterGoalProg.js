import { View, Text, StyleSheet, Dimensions } from "react-native";
import { Card } from 'react-native-elements';
import * as Progress from 'react-native-progress';

const QuarterGoalProg = () => {
    return (
        <Card>
            <Text style={{ textAlign: 'center', fontSize: 16, marginBottom: 10 }}>Quarterly Goals Progress</Text>
            <Card.Divider />
                <Text>Lose 5 Lbs</Text>
                <Progress.Bar progress={0.3} width={300} style={styles.progressBar}/>
                <Text>Land a new client</Text>
                <Progress.Bar progress={0.6} width={300} style={styles.progressBar}/>
                <Text>Learn to ollie better</Text>
                <Progress.Bar progress={0.4} width={300} style={styles.progressBar}/>
        </Card>
    )
}

const styles = StyleSheet.create ({
    progressBar: {
        marginBottom: 6,
    }
})

export default QuarterGoalProg;