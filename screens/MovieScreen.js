import React from "react";
import { View, Text, Image, StyleSheet, Button, FlatList } from "react-native";
import { useState } from "react";

export default function MovieScreen() {

    const [randomUser, setRandomUser] = useState([])



    async function getMoviesFromApi() {
        const response = await fetch("https://randomuser.me/api/");
        const data = await response.json();
        setRandomUser(data.results);
    }

    return (
        <View>
            <Text>First Name is {randomUser[0]?.name?.first} {randomUser[0]?.name?.last}</Text>
            <Button title="Get Movies from API" onPress={getMoviesFromApi} />
            <Image
                source={{
                    uri: randomUser[0]?.picture?.large,
                }} 
                style={{ width: 200, height: 200 }}
            />

        </View>
    );
}