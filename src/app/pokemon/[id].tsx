import AC from "@bacons/apple-colors";
import { Image } from "expo-image";
import { useLocalSearchParams, useNavigation } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  Text,
  useColorScheme,
  View,
} from "react-native";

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

type PokemonDetail = {
  id: number;
  name: string;
  types: string[];
  sprite: string;
  height: number;
  weight: number;
  stats: {
    name: string;
    value: number;
  }[];
  abilities: string[];
  description: string;
};

const STAT_LABELS: Record<string, string> = {
  hp: "HP",
  attack: "Attack",
  defense: "Defense",
  "special-attack": "Sp. Atk",
  "special-defense": "Sp. Def",
  speed: "Speed",
};

const STAT_COLORS: Record<string, string> = {
  hp: "#FF5959",
  attack: "#F5AC78",
  defense: "#FAE078",
  "special-attack": "#9DB7F5",
  "special-defense": "#A7DB8D",
  speed: "#FA92B2",
};

async function fetchPokemonDetail(id: string): Promise<PokemonDetail> {
  const [pokemonRes, speciesRes] = await Promise.all([
    fetch(`https://pokeapi.co/api/v2/pokemon/${id}`),
    fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}`),
  ]);

  const pokemon = await pokemonRes.json();
  const species = await speciesRes.json();

  const englishEntry = species.flavor_text_entries.find(
    (entry: { language: { name: string } }) => entry.language.name === "en"
  );

  return {
    id: pokemon.id,
    name: pokemon.name,
    types: pokemon.types.map((t: { type: { name: string } }) => t.type.name),
    sprite:
      pokemon.sprites.other["official-artwork"].front_default ||
      pokemon.sprites.front_default,
    height: pokemon.height / 10, // convert to meters
    weight: pokemon.weight / 10, // convert to kg
    stats: pokemon.stats.map(
      (s: { stat: { name: string }; base_stat: number }) => ({
        name: s.stat.name,
        value: s.base_stat,
      })
    ),
    abilities: pokemon.abilities.map(
      (a: { ability: { name: string } }) => a.ability.name
    ),
    description: englishEntry?.flavor_text.replace(/\f/g, " ") || "",
  };
}

function StatBar({ name, value }: { name: string; value: number }) {
  const maxStat = 255;
  const percentage = (value / maxStat) * 100;

  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
      <Text
        style={{
          width: 70,
          color: AC.secondaryLabel,
          fontSize: 12,
          fontWeight: "500",
        }}
      >
        {STAT_LABELS[name] || name}
      </Text>
      <Text
        style={{
          width: 35,
          color: AC.label,
          fontSize: 12,
          fontWeight: "600",
          fontVariant: ["tabular-nums"],
        }}
        selectable
      >
        {value}
      </Text>
      <View
        style={{
          flex: 1,
          height: 6,
          backgroundColor: AC.systemGray5,
          borderRadius: 3,
          overflow: "hidden",
        }}
      >
        <View
          style={{
            width: `${percentage}%`,
            height: "100%",
            backgroundColor: STAT_COLORS[name] || AC.systemBlue,
            borderRadius: 3,
          }}
        />
      </View>
    </View>
  );
}

export default function PokemonDetailRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [pokemon, setPokemon] = useState<PokemonDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const colorScheme = useColorScheme();
  const navigation = useNavigation();

  useEffect(() => {
    if (id) {
      fetchPokemonDetail(id).then((data) => {
        setPokemon(data);
        setLoading(false);
        navigation.setOptions({
          title: data.name.charAt(0).toUpperCase() + data.name.slice(1),
        });
      });
    }
  }, [id, navigation]);

  if (loading || !pokemon) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor:
            colorScheme === "dark"
              ? AC.systemBackground
              : AC.secondarySystemBackground,
        }}
      >
        <ActivityIndicator size="large" />
      </View>
    );
  }

  const primaryType = pokemon.types[0] || "normal";
  const bgColor = TYPE_COLORS[primaryType] || TYPE_COLORS.normal;

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={{
        flex: 1,
        backgroundColor:
          colorScheme === "dark"
            ? AC.systemBackground
            : AC.secondarySystemBackground,
      }}
    >
      {/* Header with image */}
      <View
        style={{
          backgroundColor: bgColor,
          paddingTop: 20,
          paddingBottom: 60,
          alignItems: "center",
          borderBottomLeftRadius: 32,
          borderBottomRightRadius: 32,
        }}
      >
        <Text
          style={{
            color: "rgba(255,255,255,0.5)",
            fontSize: 16,
            fontWeight: "700",
          }}
          selectable
        >
          #{String(pokemon.id).padStart(3, "0")}
        </Text>
        <Image
          source={{ uri: pokemon.sprite }}
          style={{ width: 200, height: 200 }}
          contentFit="contain"
        />
      </View>

      {/* Content */}
      <View style={{ padding: 20, gap: 24 }}>
        {/* Types */}
        <View style={{ flexDirection: "row", justifyContent: "center", gap: 8 }}>
          {pokemon.types.map((type) => (
            <View
              key={type}
              style={{
                backgroundColor: TYPE_COLORS[type] || TYPE_COLORS.normal,
                paddingHorizontal: 16,
                paddingVertical: 6,
                borderRadius: 16,
              }}
            >
              <Text
                style={{
                  color: "#fff",
                  fontSize: 14,
                  fontWeight: "600",
                  textTransform: "capitalize",
                }}
              >
                {type}
              </Text>
            </View>
          ))}
        </View>

        {/* Description */}
        <Text
          style={{
            color: AC.label,
            fontSize: 14,
            lineHeight: 22,
            textAlign: "center",
          }}
          selectable
        >
          {pokemon.description}
        </Text>

        {/* Physical attributes */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-around",
            backgroundColor:
              colorScheme === "dark"
                ? AC.secondarySystemBackground
                : AC.systemBackground,
            borderRadius: 16,
            borderCurve: "continuous",
            padding: 16,
          }}
        >
          <View style={{ alignItems: "center" }}>
            <Text style={{ color: AC.secondaryLabel, fontSize: 12 }}>Weight</Text>
            <Text
              style={{
                color: AC.label,
                fontSize: 18,
                fontWeight: "600",
                fontVariant: ["tabular-nums"],
              }}
              selectable
            >
              {pokemon.weight} kg
            </Text>
          </View>
          <View
            style={{
              width: 1,
              backgroundColor: AC.separator,
            }}
          />
          <View style={{ alignItems: "center" }}>
            <Text style={{ color: AC.secondaryLabel, fontSize: 12 }}>Height</Text>
            <Text
              style={{
                color: AC.label,
                fontSize: 18,
                fontWeight: "600",
                fontVariant: ["tabular-nums"],
              }}
              selectable
            >
              {pokemon.height} m
            </Text>
          </View>
        </View>

        {/* Abilities */}
        <View
          style={{
            backgroundColor:
              colorScheme === "dark"
                ? AC.secondarySystemBackground
                : AC.systemBackground,
            borderRadius: 16,
            borderCurve: "continuous",
            padding: 16,
            gap: 8,
          }}
        >
          <Text style={{ color: AC.label, fontSize: 16, fontWeight: "600" }}>
            Abilities
          </Text>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
            {pokemon.abilities.map((ability) => (
              <View
                key={ability}
                style={{
                  backgroundColor: AC.systemGray5,
                  paddingHorizontal: 12,
                  paddingVertical: 6,
                  borderRadius: 12,
                }}
              >
                <Text
                  style={{
                    color: AC.label,
                    fontSize: 13,
                    textTransform: "capitalize",
                  }}
                >
                  {ability.replace("-", " ")}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Stats */}
        <View
          style={{
            backgroundColor:
              colorScheme === "dark"
                ? AC.secondarySystemBackground
                : AC.systemBackground,
            borderRadius: 16,
            borderCurve: "continuous",
            padding: 16,
            gap: 12,
          }}
        >
          <Text style={{ color: AC.label, fontSize: 16, fontWeight: "600" }}>
            Base Stats
          </Text>
          {pokemon.stats.map((stat) => (
            <StatBar key={stat.name} name={stat.name} value={stat.value} />
          ))}
        </View>
      </View>
    </ScrollView>
  );
}
