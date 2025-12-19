import { playBackgroundMusic } from "@/components/BackgroundMusic";
import { menuStyles } from "@/styles/menu-styles";
import { Image, Text, TouchableOpacity, View } from "react-native";


export default function MenuScreen({ onNavigate }: any) {
  return (
    <View style={menuStyles.container}>
      <Image
        source={require("@/assets/images/bomb.png")}
        style={menuStyles.logo}
      />

      <Text style={menuStyles.title}>DÉMINEUR</Text>

      <TouchableOpacity
  style={menuStyles.button}
  onPress={() => {
    playBackgroundMusic(); 
    onNavigate("game");
  }}
>
  <Text style={menuStyles.buttonText}>Nouveau jeu</Text>
</TouchableOpacity>


      <TouchableOpacity
        style={menuStyles.button}
        onPress={() => onNavigate("game")}
      >
        <Text style={menuStyles.buttonText}>Continuer le jeu</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={menuStyles.button}
        onPress={() => onNavigate("help")}
      >
        <Text style={menuStyles.buttonText}>Aide</Text>
      </TouchableOpacity>

     <TouchableOpacity
  style={menuStyles.button}
  onPress={() => onNavigate("options")}
>
  <Text style={menuStyles.buttonText}>Options</Text>
</TouchableOpacity>
    </View>
  );
}
