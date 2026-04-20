import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import ProfileScreen from './screens/ProfileScreen';
import ButtonScreen from './screens/ButtonScreen';
import MenuScreen from './screens/MenuScreen';
import { MainScreen } from './screens/MainScreen';
import StudentsScreen from './screens/StudentsScreen';
import StudentScreen from './screens/StudentScreen';
import FlexBox from './screens/FlexBox';
import MovieScreen from './screens/MovieScreen';
import RandomUserScreen from './screens/RandomUserScreen';
import CountriesScreen from './screens/CountriesScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName='CountriesScreen'
        screenOptions={
          {headerShown: false}
        }
      >
        <Stack.Screen 
          name="MenuScreen" 
          component={MenuScreen}
        />
         <Stack.Screen 
          name="ProfileScreen" 
          component={ProfileScreen}
        />
         <Stack.Screen 
          name="ButtonScreen" 
          component={ButtonScreen}
        />
         <Stack.Screen 
          name="MainScreen" 
          component={MainScreen}
        />
         <Stack.Screen 
          name="StudentsScreen" 
          component={StudentsScreen}
        />
         <Stack.Screen 
          name="StudentScreen" 
          component={StudentScreen}
        />
         <Stack.Screen 
          name="FlexBox" 
          component={FlexBox}
        />
         <Stack.Screen 
          name="MovieScreen" 
          component={MovieScreen}
        />
         <Stack.Screen 
          name="RandomUserScreen" 
          component={RandomUserScreen}
        />
         <Stack.Screen 
          name="CountriesScreen" 
          component={CountriesScreen}
        />

      </Stack.Navigator>
      <StatusBar style="auto" />
    </NavigationContainer>
  );
}

