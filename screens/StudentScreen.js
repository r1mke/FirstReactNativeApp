import React from "react";
import { Text, View, StyleSheet, ScrollView } from "react-native";
import ProfileInfo from "../src/components/ProfileInfo";
import Projects from "../src/components/Projects";

export default function StudentScreen() {
    return (
            <View style={styles.container}>
                <Text style={styles.header}>Student Profile</Text>

                <ProfileInfo
                    fullname="Kerim Begić"
                    position="React Native Developer"
                    description="I am a student at ICT College in Kakanj. I am learning React Native and passionate about building mobile applications."
                    profileImage={require("../src/img/avatar-1.avif")}
                />

                <Text style={styles.projectsTitle}>Projects</Text>

                <Projects 
                    image={require("../src/img/project-1.webp")} 
                    description="Mobile App Development - Built a React Native application with modern UI design patterns."
                />

                <Projects 
                    image={require("../src/img/project-2.webp")} 
                    description="Web Project - Created a responsive web application using React and Firebase backend."
                />

                <Projects 
                    image={require("../src/img/project-3.webp")} 
                    description="E-Commerce Platform - Developed full-stack e-commerce solution with payment integration."
                />
            </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: "#fff",
        flex: 1,
        alignItems: "flex-start",
        paddingTop: 20,
    },
    header: {
        color: "#333",
        fontSize: 28,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 20,
    },
    projectsTitle: {
        color: "#333",
        fontSize: 20,
        fontWeight: "bold",
        textAlign: "center",
        marginTop: 20,
        marginBottom: 15,
        alignSelf: "center",
        width: "90%",
    },
});
