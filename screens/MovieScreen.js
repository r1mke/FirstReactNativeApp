import React from "react";
import { View, Text, Image, StyleSheet, Button, FlatList } from "react-native";
import { useState } from "react";

export default function MovieScreen() {

    const [movieName, setMovieName] = useState("Inception")
    const [movieArray, setMovieArray] = useState([])

    function changeMovieName() {
        setMovieName("Avatar 3");
    }


    async function getMoviesFromApi() {
        const response = await fetch("https://www.omdbapi.com/?s=Batman&apikey=thewdb");
        const data = await response.json();
        setMovieArray(data.Search);
        console.log(movieArray);
    }

    return (
        <View>
            <Text>Movie Screen</Text>
            <Text>My favorite movie is {movieName}</Text>
            <Button title="Change Movie Name" onPress={changeMovieName} />
            <Button title="Get Movies from API" onPress={getMoviesFromApi} />
            <FlatList
                data={movieArray}
                renderItem={({ item }) => (
                    <View>
                        <Text>{item.Title}</Text>
                    </View>
                )}
            />
        </View>
    );
}