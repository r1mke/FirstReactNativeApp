import React, { useState } from "react";
import { View, Text, Image, StyleSheet, Button, ScrollView, ActivityIndicator } from "react-native";

export default function RandomUserScreen() {
    const [user, setUser] = useState(null);

    async function getRandomUser() {
        const response = await fetch("https://randomuser.me/api/");
        const data = await response.json();
        
        if (data.results && data.results.length > 0) {
            setUser(data.results[0]);
        }
    }


    function renderUserData() {
        if (!user) {
            return <Text style={styles.noDataText}>Kliknite na dugme za učitavanje korisnika</Text>;
        }

        // Provjera slike
        let pictureUrl = "";
        if (user.picture) {
            if (user.picture.large) {
                pictureUrl = user.picture.large;
            }
        }

        // Provjera imena
        let firstName = "Nepoznato";
        let lastName = "Nepoznato";
        if (user.name) {
            if (user.name.first) {
                firstName = user.name.first;
            }
            if (user.name.last) {
                lastName = user.name.last;
            }
        }

        // Provjera ostalih podataka
        let email = "Nedostaje";
        if (user.email) {
            email = user.email;
        }

        let phone = "Nedostaje";
        if (user.phone) {
            phone = user.phone;
        }

        let city = "Nedostaje";
        if (user.location) {
            if (user.location.city) {
                city = user.location.city;
            }
        }

        let country = "Nedostaje";
        if (user.location) {
            if (user.location.country) {
                country = user.location.country;
            }
        }

        let nationality = "Nedostaje";
        if (user.nat) {
            nationality = user.nat;
        }

        return (
            <View style={styles.userContainer}>

                <Image
                    source={{ uri: pictureUrl }}
                    style={styles.profileImage}
                />
   

                <Text style={styles.nameText}>
                    {firstName} {lastName}
                </Text>

                <View style={styles.infoSection}>
                    <Text style={styles.labelText}>Email:</Text>
                    <Text style={styles.valueText}>{email}</Text>
                </View>

                <View style={styles.infoSection}>
                    <Text style={styles.labelText}>Telefon:</Text>
                    <Text style={styles.valueText}>{phone}</Text>
                </View>

                <View style={styles.infoSection}>
                    <Text style={styles.labelText}>Grad:</Text>
                    <Text style={styles.valueText}>{city}</Text>
                </View>

                <View style={styles.infoSection}>
                    <Text style={styles.labelText}>Država:</Text>
                    <Text style={styles.valueText}>{country}</Text>
                </View>

                <View style={styles.infoSection}>
                    <Text style={styles.labelText}>Narodnost:</Text>
                    <Text style={styles.valueText}>{nationality}</Text>
                </View>
            </View>
        );
    }
    

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Nasumični korisnik</Text>
            
            <View style={styles.contentContainer}>
                {renderUserData()}
            </View>

            <Button 
                title={"Učitaj novog korisnika"} 
                onPress={getRandomUser}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: "#f5f5f5",
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 20,
        textAlign: "center",
        color: "#333",
    },
    contentContainer: {
        marginBottom: 20,
        alignItems: "center",
    },
    userContainer: {
        backgroundColor: "white",
        borderRadius: 10,
        padding: 20,
        width: "100%",
    },
    profileImage: {
        marginRight: "auto",
        marginLeft: "auto",
        width: 150,
        height: 150,
        borderRadius: 75,
        marginBottom: 20,
        borderWidth: 2,
        borderColor: "#007AFF",
    },
    noImageText: {
        fontSize: 14,
        color: "#999",
        marginBottom: 20,
        textAlign: "center",
    },
    nameText: {
        fontSize: 22,
        fontWeight: "bold",
        marginBottom: 20,
        textAlign: "center",
        color: "#333",
    },
    infoSection: {
        marginBottom: 15,
        paddingBottom: 10,
        borderBottomWidth: 1,
        borderBottomColor: "#eee",
    },
    labelText: {
        fontSize: 14,
        fontWeight: "600",
        color: "#666",
        marginBottom: 5,
    },
    valueText: {
        fontSize: 16,
        color: "#333",
    },
    noDataText: {
        fontSize: 16,
        color: "#999",
        textAlign: "center",
        marginVertical: 40,
    },
});
