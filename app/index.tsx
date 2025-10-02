import { Card } from "@/components/Card";
import { PokemonCard } from "@/components/pokemons/PokemonCard";
import { Row } from "@/components/pokemons/Row";
import { SearchBar } from "@/components/SearchBar";
import { SortButton } from "@/components/SortButton";
import { ThemedText } from "@/components/ThemedText";
import { getPokemonId } from "@/fonctions/pokemon";
import { useInfiniteFetchQuery } from "@/hooks/useFetchQuery";
import { useThemeColors } from "@/hooks/useThemeColors";
import { useState } from "react";
import { ActivityIndicator, FlatList, Image, SafeAreaView, StyleSheet } from "react-native";

export default function Index() {
  const colors = useThemeColors();
  // const pokemons = Array.from({length:35},(_,k)=>({
  //   name :'Pokemon name',
  //   id: k+1
  // }))//Fonction pour créer des pokemon fictifs

  const {data,isFetching,fetchNextPage} = useInfiniteFetchQuery('/pokemon?limit=21');//Recupération des données de l'api
  const pokemons = data?.pages.flatMap(page => page.results.map(
    r=>({name:r.name,id:getPokemonId(r.url)})
  )) ?? [];//Rassembler tous les Pokémon de toutes les pages déjà chargées en un seul tableau exploitable, ou bien retourner [] si rien n’a encore été chargé.
  const [search,setSearch] = useState('');//Props pour le champ de recherche
  const filteredPokemons = 
  [
    ...(search ? pokemons.filter(
      p=>p.name.includes(search.toLowerCase()) 
      || p.id.toString()===search) : pokemons)
    ].sort((a,b) =>(a[sortkey] < b[sortkey] ? -1 : 1));

  const [sortkey,setSortKey] = useState<"id" |"name">("id");
  
  return (
    <SafeAreaView style={[styles.container,{backgroundColor:colors.tint}]}>
          <Row style={styles.header} gap={16}>
            <Image 
            //require si l'image est inclu dans l'app et devra être publiée avec
            source={require("@/assets/images/pokeball.png")}
            width={24} height={24}
            />
              {/* Utiliser le composant ThemedText avec la variante "headline" */}
            <ThemedText variant="headline" color="grayWhite">Pokédex</ThemedText>
          </Row>
          <Row>
            <SearchBar value={search} onChange={setSearch}/>
            <SortButton value={sortkey} onChange={setSortKey}/>
          </Row>
          <Card style={styles.body}>
            
            <FlatList //Liste pour afficher les pokemons
            data={filteredPokemons} //données dont il s'agit
            contentContainerStyle={[styles.gridGap,styles.list]}//POur l'espacement veritical
            columnWrapperStyle={styles.gridGap}//Pour espacer les éléments de coté (horizontal)
            numColumns={3}//Pour avoir 3 colones (ne peux pas être changé dynamiquement, il faut redemarrer l'emulateur)
            ListFooterComponent={
              //Pour inclure le chargement 
              isFetching ? <ActivityIndicator color={colors.tint}/>:null
            }
              //Lorsqu'on atteint la fin de la liste
            onEndReached={
              search ? undefined : ()=>{fetchNextPage()}//Charger la page suivante
            }
            renderItem={({item})=> //Toujours item pour chaque éléments de liste
              <PokemonCard id={item.id} name={item.name} style={{flex:1/3}}/>
            }
            keyExtractor={(item)=>item.id.toString()}//Associer l'id de la liste
            />
          </Card>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
        flex: 1,//prend toute l'espace de l'écran
        padding:4//Sur les coté
      },
      header:{
        //flexDirection:'row',//Aligner text et icone sur la même ligne
        //alignItems:'center',//Aligner les deux au centre
        //gap:16,//La distance entre les deux
        paddingHorizontal:12,
        paddingVertical:8
      },
      body:{
        flex:1,
        margin:4,
        marginTop:16
      },
      gridGap:{
        gap:8
      },
      list:{
        padding:12
      }
})