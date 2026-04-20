import React from "react";
import { View, Text, Image, StyleSheet, Button } from "react-native";
import { useState, useEffect } from "react";


export default function CountriesScreen() {

    const[countries, setCountries] = useState([]);
    const[currentIndex, setCurrentIndex] = useState(0);


    useEffect(()=> {
        loadCountries();
    }, [])


    // dohvata podatke iz fajla i sprema ih u state varijablu countries
    function loadCountries(){
        setCountries(require("../assets/countries.json"));
    }

    function goToNextCountry(){
        if(currentIndex < countries.length - 1){
            setCurrentIndex(currentIndex + 1);
        } else {
            setCurrentIndex(0);
        }

        // trenutni indeks 0
        // klik na dugme next
        // goToNextCountry()
        // 0 < 8-1=7 => true
        // trenutni indeks postaje 0 + 1 = 1

        // trenutni indeks 1
        // klik na dugme next
        // goToNextCountry()
        // 1 < 8-1=7 => true
        // trenutni indeks postaje 1 + 1 = 2

        // trenutni indeks 2
        // klik na dugme next
        // goToNextCountry()
        // 2 < 8-1=7 => true
        // trenutni indeks postaje 2 + 1 = 3

        // trenutni indeks 3
        // klik na dugme next
        // goToNextCountry()
        // 3 < 8-1=7 => true
        // trenutni indeks postaje 3 + 1 = 4


        // trenutni indeks 4
        // klik na dugme next
        // goToNextCountry()
        // 4 < 8-1=7 => true
        // trenutni indeks postaje 4 + 1 = 5

        // trenutni indeks 5
        // klik na dugme next
        // goToNextCountry()
        // 5 < 8-1=7 => true
        // trenutni indeks postaje 5 + 1 = 6

        // trenutni indeks 6
        // klik na dugme next
        // goToNextCountry()
        // 6 < 8-1=7 => true
        // trenutni indeks postaje 6 + 1 = 7

        // trenutni indeks 7
        // klik na dugme next
        // goToNextCountry()
        // 7 < 8-1=7 => false
        // trenutni indeks postaje 0

    }

    function goToPreviousCountry(){
        if(currentIndex > 0){
            setCurrentIndex(currentIndex - 1);
        }
        else {
            setCurrentIndex(countries.length - 1);
        }
    }


    function renderCountryData(){
        if(countries.length === 0){
            return <Text>Učitavanje podataka ili trenutno nema podataka</Text>
        }
        
        // svi podaci o drzavi Francuska
        const country = countries[currentIndex];

        let flagUrl = "";
        if(country.flag) {
            flagUrl = country.flag;
        }

        let name = "";
        if(country.name) {
            name = country.name;
        }

        let description = "";
        if(country.description) {
            description = country.description;
        }

        let capital = "";
        if(country.capital) {
            capital = country.capital;
        }

        let population = "";
        if(country.population) {
            population = country.population;
        }
        
        // brojac zemalja
        let countryCounter = currentIndex + 1;

        return (
            <View>

                <Image
                    source={{uri: flagUrl }}
                    style={{width: 200, height: 100}}
                />

                <Text>{name}</Text>
                <Text>{countryCounter} od {countries.length}</Text>

                <View style={styles.infoSection}>
                    <Text style={styles.infoTitle}>Opis:</Text>
                    <Text style={styles.infoText}>{description}</Text>
                </View>

                <View style={styles.infoSection}>
                    <Text style={styles.infoTitle}>Glavni grad:</Text>
                    <Text style={styles.infoText}>{capital}</Text>
                </View>

                <View style={styles.infoSection}>
                    <Text style={styles.infoTitle}>Populacija:</Text>
                    <Text style={styles.infoText}>{population}</Text>
                </View>

            </View>
        )


    }



    return (
        <View style={styles.container}>
            <Text style={styles.title}>Države svijeta</Text>

            <View style={styles.contentContainer}>
                {renderCountryData()}
            </View>

            <View style={styles.buttonContainer}>
                <Button
                    title="<-- Prethodna"
                    onPress={goToPreviousCountry}
                    color="blue"
                />

                 <Button
                    title="Sljedeća -->"
                    onPress={goToNextCountry}
                    color="blue"
                />
            </View>

        </View>
    )
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: "#ccc",
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 20,
        textAlign: "center",
        color: "black",
    },
    contentContainer: {
        backgroundColor: "white",
        padding: 20,
        width: "100%",
    },
    infoSection: {
        marginBottom: 15,
        paddingBottom: 15,
        borderBottomWidth: 1,
        borderBottomColor: "#ccc",
    },
    infoTitle: {
        fontSize: 14,
        fontWeight: "bold",
        color: "#ccc",
        marginBottom: 5,
    },
    infoText: {
        fontSize: 16,
        color: "black",
    },
    buttonContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        gap: 10,
    },


})
