import AC from "@bacons/apple-colors";
import { Image } from "expo-image";
import { Link } from "expo-router";
import { Pressable, Text, View } from "react-native";

const TYPE_COLORS: Record<string, string> = {
  normal: "#A8A878",
  fire: "#F08030",
  water: "#6890F0",
  electric: "#F8D030",
  grass: "#78C850",
  ice: "#98D8D8",
  fighting: "#C03028",
  poison: "#A040A0",
  ground: "#E0C068",
  flying: "#A890F0",
  psychic: "#F85888",
  bug: "#A8B820",
  rock: "#B8A038",
  ghost: "#705898",
  dragon: "#7038F8",
  dark: "#705848",
  steel: "#B8B8D0",
  fairy: "#EE99AC",
};

export type PokemonBasic = {
  id: number;
  name: string;
  types: string[];
  sprite: string;
};

export function PokemonCard({ pokemon }: { pokemon: PokemonBasic }) {
  const primaryType = pokemon.types[0] || "normal";
  const bgColor = TYPE_COLORS[primaryType] || TYPE_COLORS.normal;

  return (
    <Link href={`/pokemon/${pokemon.id}`} asChild>
      <Link.Trigger withAppleZoom>
        <Pressable
          style={({ pressed }) => ({
            flex: 1,
            backgroundColor: bgColor,
            borderRadius: 16,
            borderCurve: "continuous",
            padding: 12,
            minHeight: 120,
            opacity: pressed ? 0.9 : 1,
            transform: [{ scale: pressed ? 0.98 : 1 }],
          })}
        >
          <View style={{ flex: 1, flexDirection: "row", justifyContent: "space-between" }}>
            <View style={{ flex: 1, gap: 4 }}>
              <Text
                style={{
                  color: "rgba(255,255,255,0.5)",
                  fontSize: 12,
                  fontWeight: "700",
                }}
              >
                #{String(pokemon.id).padStart(3, "0")}
              </Text>
              <Text
                style={{
                  color: "#fff",
                  fontSize: 16,
                  fontWeight: "700",
                  textTransform: "capitalize",
                }}
              >
                {pokemon.name}
              </Text>
              <View style={{ flexDirection: "row", gap: 4, flexWrap: "wrap", marginTop: 4 }}>
                {pokemon.types.map((type) => (
                  <View
                    key={type}
                    style={{
                      backgroundColor: "rgba(255,255,255,0.25)",
                      paddingHorizontal: 8,
                      paddingVertical: 2,
                      borderRadius: 10,
                    }}
                  >
                    <Text
                      style={{
                        color: "#fff",
                        fontSize: 10,
                        fontWeight: "600",
                        textTransform: "capitalize",
                      }}
                    >
                      {type}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
            <Image
              source={{ uri: pokemon.sprite }}
              style={{ width: 80, height: 80 }}
              contentFit="contain"
            />
          </View>
        </Pressable>
      </Link.Trigger>
      <Link.Preview />
    </Link>
  );
}

export function PokemonCardSkeleton() {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: AC.systemGray4 as any,
        borderRadius: 16,
        borderCurve: "continuous",
        padding: 12,
        minHeight: 120,
      }}
    >
      <View style={{ flex: 1, gap: 8 }}>
        <View
          style={{
            width: 40,
            height: 12,
            backgroundColor: AC.systemGray3 as any,
            borderRadius: 4,
          }}
        />
        <View
          style={{
            width: 80,
            height: 16,
            backgroundColor: AC.systemGray3 as any,
            borderRadius: 4,
          }}
        />
      </View>
    </View>
  );
}
