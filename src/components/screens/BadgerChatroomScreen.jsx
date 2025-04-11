import { StyleSheet, View, Text, FlatList, RefreshControl, Modal, Button, Pressable, Alert, TextInput } from "react-native";
import { useEffect, useState } from 'react';
import * as SecureStore from 'expo-secure-store';

import BadgerChatMessage from '../helper/BadgerChatMessage';

function BadgerChatroomScreen(props) {

    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);

    const [modal, setModal] = useState(false);
    const [title, setTitle] = useState('');
    const [body, setBody] = useState('');

    function refresh() {
        setLoading(true);

        fetch(`https://cs571api.cs.wisc.edu/rest/s25/hw9/messages?chatroom=${props.name}`, {
            headers: {
                "X-CS571-ID": "bid_61ae979f00d52bf71597dca41d1b9ba0ef894394fe94d1261cf100421f5d5c53"
            }
        }).then(res => res.json())
            .then(data => {
                setMessages(data.messages);
                setLoading(false);
            })

    }

    function handlePost() {
        SecureStore.getItemAsync("token").then(t => {
            fetch(`https://cs571api.cs.wisc.edu/rest/s25/hw9/messages?chatroom=${props.name}`, {
                method: "POST",
                headers: {
                    "X-CS571-ID": "bid_61ae979f00d52bf71597dca41d1b9ba0ef894394fe94d1261cf100421f5d5c53",
                    "Authorization": `Bearer ${t}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    title: title,
                    content: body
                })
            })
                .then(res => {
                    if (res.status === 200) {
                        Alert.alert("Post Successful", `Successfully posted to ${props.name}!`);
                        refresh();
                    } else {
                        Alert.alert("Post Failed", `Couldn't post to ${props.name}!`);
                    }
                })
        })

        setModal(o => !o);
        setTitle('');
        setBody('');
    }

    function handleDelete(id) {
        SecureStore.getItemAsync("token").then(t => {
            fetch(`https://cs571api.cs.wisc.edu/rest/s25/hw9/messages?id=${id}`, {
                method: "DELETE",
                headers: {
                    "X-CS571-ID": "bid_61ae979f00d52bf71597dca41d1b9ba0ef894394fe94d1261cf100421f5d5c53",
                    "Authorization": `Bearer ${t}`,
                    "Content-Type": "application/json"
                }
            })
                .then(res => {
                    if (res.status === 200) {
                        Alert.alert("Delete Successful", `Successfully deleted post from ${props.name}!`);
                        refresh();
                    } else {
                        Alert.alert("Delete Failed", `Couldn't delete post from ${props.name}!`);
                    }
                })
        })
    }

    function handleCancel() {
        setModal(o => !o);
        setTitle('');
        setBody('');
    }

    useEffect(() => { refresh(); }, []);

    return <View style={styles.container}>
        { /* source: https://stackoverflow.com/questions/45659610/how-to-set-refresh-indicator-of-flatlist-in-react-native */}
        <FlatList
            data={messages}
            refreshControl={
                <RefreshControl
                    onRefresh={refresh}
                    refreshing={loading}
                    tintColor='crimson' />
            }
            keyExtractor={m => m.id}
            renderItem={obj => <BadgerChatMessage {...obj.item} delete={handleDelete} />}
        >
        </FlatList>
        <Modal
            animationType="fade"
            transparent={true}
            visible={modal}
            onRequestClose={() => {
                Alert.alert("Modal closed.");
                setModal(false);
            }}>
            <View style={styles.modBackground}>
                <View style={styles.mod}>
                    <Text style={{ fontSize: 24, padding: 8 }}>Create Post</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Title*"
                        placeholderTextColor={'lightgray'}
                        clearTextOnFocus
                        onChangeText={text => setTitle(text)}
                        value={title}
                    />
                    <TextInput
                        style={[styles.input, { height: 70 }]}
                        placeholder="Body*"
                        placeholderTextColor={'lightgray'}
                        autoCapitalize="sentences"
                        multiline={true}
                        clearTextOnFocus
                        onChangeText={text => setBody(text)}
                        value={body}
                    />
                    <View style={styles.buttonContainer}>
                        <Button color='grey' title="Cancel" onPress={handleCancel} />
                        <Button color='crimson' title="Post" onPress={handlePost} disabled={title == "" || body == ""} />
                    </View>
                </View>
            </View>
        </Modal>
        {
            props.isGuest ? null :
                <View style={{ width: '100%', padding: 8, backgroundColor: 'crimson' }}>
                    <Button color='white' title='Add Post' onPress={() => setModal(true)} />
                </View>
        }
    </View>
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'whitesmoke',
        alignItems: 'center',
        justifyContent: 'center'
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'center'
    },
    button: {
        paddingVertical: 8,
        paddingHorizontal: 16,
        margin: 8
    },
    text: {
        color: 'crimson',
        fontSize: 16,
        fontWeight: 600
    },
    modBackground: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        alignItems: 'center',
        justifyContent: 'center'
    },
    mod: {
        backgroundColor: 'white',
        borderRadius: 10,
        padding: 8,
        width: '80%',
    },
    input: {
        textAlign: 'left',
        height: 35,
        borderColor: 'gray',
        borderWidth: 0.5,
        padding: 8,
        margin: 8,
    }
});

export default BadgerChatroomScreen;