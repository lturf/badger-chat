import { Alert, Button, StyleSheet, Text, View, TextInput } from "react-native";
import { useState } from 'react';

function BadgerLoginScreen(props) {

    const [user, setUser] = useState('');
    const [pin, setPin] = useState('');

    return <View style={styles.container}>
        <Text style={{ fontSize: 36, padding: 8 }}>BadgerChat Login</Text>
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
        <Button color="crimson" title="Login" onPress={() => {
            if (user == '' || pin == '') {
                Alert.alert("Login Failed", "You must provide both a username and pin!");
            }
            else if (pin.length !== 7) {
                Alert.alert("Login Failed", "Pin must be exactly 7 digits!");
            }
            else {
                props.handleLogin(user, pin);
            }
        }} />
        <Text style={styles.text}>New to BadgerChat?</Text>
        <View style={styles.buttonContainer}>
            <Button color="grey" title="Signup" onPress={() => props.setIsRegistering(true)} />
            <Button color="grey" title="Continue As Guest" onPress={() => props.setIsGuest(true)} />
        </View>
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
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'center'
    },
    text: {
        fontSize: 16,
        paddingTop: 24,
        paddingBottom: 8
    }
});

export default BadgerLoginScreen;