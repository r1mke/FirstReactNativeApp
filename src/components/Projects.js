import React from "react";
import { View, StyleSheet, Image, Text } from "react-native";

export default function Projects(props) {
    return (
        <View style={styles.container}>
            <Image style={styles.projectImage} source={props.image} />
            <View style={styles.descriptionContainer}>
                <Text style={styles.description}>{props.description}</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: "90%",
        alignSelf: "center",
        marginVertical: 15,
        borderRadius: 10,
        backgroundColor: "#f5f5f5",
        flexDirection: "row",
        alignItems: "center",
        padding: 10,
        overflow: "hidden",
    },
    projectImage: {
        width: 120,
        height: 120,
        borderRadius: 8,
        resizeMode: "cover",
        marginRight: 15,
    },
    descriptionContainer: {
        flex: 1,
    },
    description: {
        fontSize: 14,
        color: "#333",
        lineHeight: 20,
        fontWeight: "500",
    },
});
