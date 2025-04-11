import { Alert, Button, StyleSheet, Text, View, TextInput } from "react-native";
import { useState } from 'react';

function BadgerRegisterScreen(props) {
    const [user, setUser] = useState('');
    const [pin, setPin] = useState('');
    const [confirm, setConfirm] = useState('');

    return <View style={styles.container}>
        <Text style={{ fontSize: 36, padding: 8 }}>Join BadgerChat!</Text>
        <TextInput
            style={styles.input}
            placeholder="Username*"
            placeholderTextColor={'lightgray'}
            clearTextOnFocus
            autoCapitalize="none"
            onChangeText={text => setUser(text)}
            value={user}
        />
        <TextInput
            style={styles.input}
            placeholder="PIN*"
            placeholderTextColor={'lightgray'}
            clearTextOnFocus
            keyboardType="number-pad"
            secureTextEntry={true}
            maxLength={7}
            onChangeText={text => setPin(text)}
            value={pin}
        />
        <TextInput
            style={styles.input}
            placeholder="Confirm PIN*"
            placeholderTextColor={'lightgray'}
            clearTextOnFocus
            keyboardType="number-pad"
            secureTextEntry={true}
            maxLength={7}
            onChangeText={text => setConfirm(text)}
            value={confirm}
        />
        <Button color="crimson" title="Signup" onPress={() => {
            if (user == '' || pin == '') {
                Alert.alert("Signup Failed", "You must provide both a username and pin!");
            }
            else if (pin != confirm) {
                Alert.alert("Signup Failed", "Pins do not match!");
            }
            else if (pin.length !== 7) {
                Alert.alert("Signup Failed", "Pin must be exactly 7 digits!");
            }
            else {
                props.handleSignup(user, pin)
            }
        }} />
        <Button color="grey" title="Nevermind!" onPress={() => props.setIsRegistering(false)} />
    </View>;
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
    input: {
        textAlign: 'left',
        height: 35,
        width: '70%',
        borderColor: 'gray',
        borderWidth: 0.5,
        padding: 8,
        margin: 8
    }
});

export default BadgerRegisterScreen;