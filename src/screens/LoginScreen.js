import { View, Text, Button } from "react-native";

export default function LoginScreen(props) {
   const { navigation } = props;
   return (
      <View>
         <Text>Login Screen</Text>

         <Button title="Back" onPress={() => navigation.goBack()} />
      </View>
   );
}
