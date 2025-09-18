import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

export default function ArtistDetail() {
  const { id, firstname } = useLocalSearchParams();

  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text>Détails de l’artiste n°{id}</Text>
      <Text>{firstname}</Text>
    </View>
  );
}
