import { useThemeColors } from "@/hooks/useThemeColors"
import { Link } from "expo-router"
import { Image, Pressable, StyleSheet, View, ViewStyle } from "react-native"
import { Card } from "../Card"
import { ThemedText } from "../ThemedText"

type Props = {
    style?: ViewStyle,//Le style qui sera reçu en paramètre
    id:number,//id du pokemon
    name:string//nom du pokemon
}

export function PokemonCard({style,id,name}:Props){
    const colors = useThemeColors();
    //Applique le style
    return <Link href={{pathname :"/pokemon/[id]", params : {id:id} }} asChild>
        <Pressable style={style}>
            <Card style={[styles.card]}>
                <View style={[styles.shadow,{backgroundColor:colors.grayBackground}]}/>
                {/* Afficher l'id en string avec le format #+'000'+id  */}
                <ThemedText style={styles.id} variant="caption" color="grayMedium">#{id.toString().padStart(3,'0')}</ThemedText>
                <Image 
                source={{uri:`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`}} 
                width={72}
                height={72}
                />
                <ThemedText>{name}</ThemedText>
            </Card>
        </Pressable>
    </Link>
}

const styles = StyleSheet.create({
    card:{
        position:'relative',
        alignItems:'center',
        padding:4
    },
    id:{
        alignSelf:'flex-end'
    },
    shadow:{
        position:'absolute',
        bottom:0,
        left:0,
        right:0,
        height:44,
        borderRadius:7
    }
})