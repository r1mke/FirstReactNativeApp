import React from "react";
import { Text, View, StyleSheet, Image } from "react-native";

export default function ProfileInfo(props) {
    return (
        <View style={styles.container}>
            <Image style={styles.profileImage} source={props.profileImage} />
            <View style={styles.infoContainer}>
                <Text style={styles.fullname}>{props.fullname}</Text>
                <Text style={styles.position}>{props.position}</Text>
                <Text style={styles.description}>{props.description}</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: "90%",
        alignSelf: "center",
        backgroundColor: "#f5f5f5",
        borderRadius: 10,
        padding: 20,
        marginVertical: 15,
        alignItems: "center",
    },
    profileImage: {
        width: 120,
        height: 120,
        borderRadius: 60,
        marginBottom: 15,
        borderWidth: 3,
        borderColor: "#333",
    },
    infoContainer: {
        alignItems: "center",
    },
    fullname: {
        fontSize: 22,
        fontWeight: "bold",
        color: "#333",
        marginBottom: 5,
    },
    position: {
        fontSize: 16,
        color: "#666",
        marginBottom: 10,
        fontWeight: "600",
    },
    description: {
        fontSize: 14,
        color: "#777",
        textAlign: "center",
        lineHeight: 20,
    },
});
