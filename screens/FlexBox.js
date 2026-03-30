import React from 'react';
import { Text, View, StyleSheet, Image } from 'react-native';

export default function FlexBox() {
    return (
        <View style={styles.container}>

            <View style={styles.profileContainer}>
                <Image
                source={require("../src/img/avatar-2.avif")}
                style={styles.profileImage} 
                />
                <Text style={styles.name}>Kerim Begić</Text>
                <Text style={styles.description}>I'm a student
                    at ICT College in Kakanj.
                    I'm learning React Native</Text>
            </View>


            <View style={styles.projectContainer}>
                <Image
                source={require("../src/img/project-2.webp")}
                style={styles.projectImage} 
                />

                <View style={styles.projectInfo}>
                    <Text style={styles.projectTitle}>My First Web Project</Text>
                    <Text style={styles.projectDescription}>I built a
                        responsive web application using
                        React and Firebase backend</Text>
                </View>
            </View>

            
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
    },
    profileContainer: {
        alignItems: "center",
    },
    projectContainer: {
        marginTop: 40,
        flexDirection: "row",
        alignItems: "center",
    },
    projectInfo: {
        height: "70%",
        marginLeft: 20,
        justifyContent: "space-evenly",
    },
    name: {
        textAlign: "left",
    },
    myProjectTitle: {
        fontSize: 24,
        fontWeight: "bold",
        textAlign: "left",
    },
    profileImage: {
        width: 100,
        height: 100,
        borderRadius: 50,
        textAlign: "right",
    },
    projectImage: {
        width: 100,
        height: 100,
    },
})