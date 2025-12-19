import { Text, TouchableOpacity, View } from "react-native";

export default function HelpScreen({ onBack }: any) {
  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 18, fontWeight: "bold" }}>
        Comment jouer ?
      </Text>

      <Text style={{ marginTop: 10 }}>
        Le but du démineur est de révéler toutes les cases qui ne contiennent
        pas de bombe.
        {"\n\n"}
        - Touchez une case pour la révéler
        - Un nombre indique le nombre de bombes adjacentes
        - Si vous touchez une bombe, la partie est perdue
      </Text>

      <TouchableOpacity onPress={onBack} style={{ marginTop: 20 }}>
        <Text style={{ color: "#1bb5fc" }}>← Retour</Text>
      </TouchableOpacity>
    </View>
  );
}
