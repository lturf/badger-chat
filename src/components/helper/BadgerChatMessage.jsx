import { Text, Button, Alert } from "react-native";
import { useState, useEffect } from 'react';
import BadgerCard from "./BadgerCard"
import * as SecureStore from 'expo-secure-store';

function BadgerChatMessage(props) {

    const dt = new Date(props.created);
    const [username, setUsername] = useState('');

    useEffect(() => {
        SecureStore.getItemAsync("username").then(u => { setUsername(u); });
    }, []);

    const handleDelete = () => {
        props.delete(props.id);
    }

    if (props.poster == username) {
        return <BadgerCard style={{ marginTop: 16, marginLeft: 8, marginRight: 8 }}>
            <Text style={{ fontSize: 28, fontWeight: 600 }}>{props.title}</Text>
            <Text style={{ fontSize: 12 }}>by {props.poster} | Posted on {dt.toLocaleDateString()} at {dt.toLocaleTimeString()}</Text>
            <Text></Text>
            <Text>{props.content}</Text>
            <Button color='crimson' title='Delete Post' onPress={handleDelete} />
        </BadgerCard>
    } else {
        return <BadgerCard style={{ marginTop: 16, marginLeft: 8, marginRight: 8 }}>
            <Text style={{ fontSize: 28, fontWeight: 600 }}>{props.title}</Text>
            <Text style={{ fontSize: 12 }}>by {props.poster} | Posted on {dt.toLocaleDateString()} at {dt.toLocaleTimeString()}</Text>
            <Text></Text>
            <Text>{props.content}</Text>
        </BadgerCard>
    }
}

export default BadgerChatMessage;