import AC from "@bacons/apple-colors";
import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Text,
  useColorScheme,
  View,
} from "react-native";
import { useNavigation } from "expo-router";
import { PokemonCard, PokemonCardSkeleton, type PokemonBasic } from "@/components/pokemon-card";

const POKEMON_LIMIT = 151; // Original 151 Pokémon

async function fetchPokemonList(): Promise<PokemonBasic[]> {
  const response = await fetch(
    `https://pokeapi.co/api/v2/pokemon?limit=${POKEMON_LIMIT}`
  );
  const data = await response.json();

  const pokemonDetails = await Promise.all(
    data.results.map(async (pokemon: { name: string; url: string }, index: number) => {
      const id = index + 1;
      const detailResponse = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${id}`
      );
      const detail = await detailResponse.json();
      return {
        id,
        name: pokemon.name,
        types: detail.types.map((t: { type: { name: string } }) => t.type.name),
        sprite: detail.sprites.other["official-artwork"].front_default ||
          detail.sprites.front_default,
      };
    })
  );

  return pokemonDetails;
}

export default function IndexRoute() {
  const [pokemon, setPokemon] = useState<PokemonBasic[]>([]);
  const [filteredPokemon, setFilteredPokemon] = useState<PokemonBasic[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const colorScheme = useColorScheme();
  const navigation = useNavigation();

  useEffect(() => {
    fetchPokemonList().then((data) => {
      setPokemon(data);
      setFilteredPokemon(data);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    navigation.setOptions({
      headerSearchBarOptions: {
        placeholder: "Search Pokémon",
        onChangeText: (event: { nativeEvent: { text: string } }) => {
          setSearch(event.nativeEvent.text);
        },
      },
    });
  }, [navigation]);

  useEffect(() => {
    if (!search.trim()) {
      setFilteredPokemon(pokemon);
    } else {
      const query = search.toLowerCase();
      setFilteredPokemon(
        pokemon.filter(
          (p) =>
            p.name.toLowerCase().includes(query) ||
            String(p.id).includes(query)
        )
      );
    }
  }, [search, pokemon]);

  const renderItem = useCallback(
    ({ item }: { item: PokemonBasic }) => <PokemonCard pokemon={item} />,
    []
  );

  const keyExtractor = useCallback((item: PokemonBasic) => String(item.id), []);

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: colorScheme === "dark" ? AC.systemBackground : AC.secondarySystemBackground,
        }}
      >
        <FlatList
          data={Array.from({ length: 20 }, (_, i) => i)}
          renderItem={() => <PokemonCardSkeleton />}
          keyExtractor={(item) => String(item)}
          numColumns={2}
          columnWrapperStyle={{ gap: 12 }}
          contentContainerStyle={{ padding: 16, gap: 12, paddingTop: 160 }}
          scrollEnabled={false}
        />
        <View
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <ActivityIndicator size="large" />
          <Text style={{ color: AC.secondaryLabel, marginTop: 12, fontSize: 14 }}>
            Loading Pokémon...
          </Text>
        </View>
      </View>
    );
  }

  return (
    <FlatList
      data={filteredPokemon}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      numColumns={2}
      columnWrapperStyle={{ gap: 12 }}
      contentContainerStyle={{ padding: 16, gap: 12 }}
      contentInsetAdjustmentBehavior="automatic"
      style={{
        backgroundColor: colorScheme === "dark" ? AC.systemBackground : AC.secondarySystemBackground,
      }}
      ListEmptyComponent={
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center", paddingTop: 100 }}>
          <Text style={{ color: AC.secondaryLabel, fontSize: 16 }}>
            No Pokémon found
          </Text>
        </View>
      }
    />
  );
}
