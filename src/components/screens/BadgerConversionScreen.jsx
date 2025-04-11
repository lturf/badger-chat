import { Alert, Button, StyleSheet, Text, View } from "react-native";

function BadgerConversionScreen(props) {

    function handleSignUp() {
        props.setIsRegistering(true);
        props.setIsGuest(false);
    }

    return <View style={styles.container}>
        <Text style={{ fontSize: 24, marginTop: -100 }}>Ready to signup?</Text>
        <Text>Join BadgerChat to be able to make posts!</Text>
        <Text />
        <Button title="Signup!" color="crimson" onPress={handleSignUp} />

    </View>
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    }
});

export default BadgerConversionScreen;