import { useState } from 'react';
import { Input, Button } from 'react-native-elements';
import { Text, View, StyleSheet } from 'react-native';

const MajorGoalsScreen = () => {
    const [inputValue, setInputValue] = useState({
        input1: '',
        input2: '',
        input3: ''
    });

    const handleTextChange = (label, value) => {
        switch (label) {
            case 'Major Goal 1':
                setInputValue({ ...inputValue, input1: value })
                break;
            case 'Major Goal 2':
                setInputValue({ ...inputValue, input2: value })
                break;
            case 'Major Goal 3':
                setInputValue({ ...inputValue, input3: value })
                break;
        }
    };

    const handleButtonPress = () => {
        if (!inputValue.input1 && !inputValue.input2 && !inputValue.input3) {
            alert('Please add at least one Major Goal');
            return;
        } else if (inputValue.input1.length > 0 && !inputValue.input2 && !inputValue.input3) {
            alert(`Saved Major Goals:\nGoal 1: ${inputValue.input1}`);
        } else if (inputValue.input1.length > 0 && inputValue.input2.length > 0 && !inputValue.input3) {
            alert(`Saved Major Goals:\nGoal 1: ${inputValue.input1}\nGoal 2: ${inputValue.input2}`);
        } else {
            alert(`Saved Major Goals:\nGoal 1: ${inputValue.input1}\nGoal 2: ${inputValue.input2}\nGoal 3: ${inputValue.input3}`);
        }
    };

    return (
        <View style={styles.container}>
                <Text>
                    Major Goals are the long-term objectives that you want to achieve in various aspects of your life. They provide direction and purpose, helping you to focus your efforts on what truly matters.
                </Text>
            <View style={{ marginTop: 20 }}>
                <Input 
                    placeholder='Enter your first Major Goal'
                    onChangeText={(text) => handleTextChange('Major Goal 1', text )}
                    value={inputValue.input1}
                    label='Major Goal 1'
                />
                <Input 
                    placeholder='Enter your second Major Goal'
                    onChangeText={(text) => handleTextChange('Major Goal 2', text )}
                    value={inputValue.input2}
                    label='Major Goal 2'
                />
                <Input 
                    placeholder='Enter your second Major Goal'
                    onChangeText={(text) => handleTextChange('Major Goal 3', text )}
                    value={inputValue.input3}
                    label='Major Goal 3'
                />
                <Button 
                    title='Save'
                    onPress={handleButtonPress}
                    containerStyle={styles.buttonContainer}
                />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        margin: 10
    },
    buttonContainer: {
        justifyContent: 'center',
        margin: 10
    }
})

export default MajorGoalsScreen;