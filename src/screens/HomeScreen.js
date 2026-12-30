import { View, Text, Button } from "react-native";

export default function HomeScreen(props) {
   const { navigation } = props;

   return (
      <View>
         <Text>Home Screen</Text>

         <Button title="Login" onPress={() => navigation.navigate("Login")} />
      </View>
   );
}
