import { Colors } from "@/constants/Colors";
import { useThemeColors } from "@/hooks/useThemeColors";
import { StyleSheet, Text, TextProps } from "react-native";

// Definir les styles pour les variantes de texte
const styles = StyleSheet.create({
    body3:{
        fontSize:10,
        lineHeight:16,
    },
    headline:{
        fontSize:24,
        lineHeight:32,
        fontWeight:"bold"
    },
    caption:{
        fontSize:8,
        lineHeight:12,
    },
    subtitle1:{
        fontSize:14,
        lineHeight:16,
        fontWeight:"bold"
    },
    subtitle2:{
        fontSize:12,
        lineHeight:16,
        fontWeight:"bold"
    },
    subtitle3:{
        fontSize:10,
        lineHeight:16,
        fontWeight:"bold"
    },
    body1:{
        fontSize:14,
        lineHeight:16,
    },
    body2:{
        fontSize:12,
        lineHeight:16,
    }
})

// Definir les props du composant ThemedText
type Props = TextProps & {
    variant?:keyof typeof styles,//recupere les cles du styles (body1,body2,caption...)
    color?:keyof typeof Colors["light"],// La prop color doit être une clé de l’objet Colors.light.
}
// Composant ThemedText
export function ThemedText({variant,color, style, ...rest}:Props){
    
    const colors = useThemeColors()//Recuperer l'objet 
    return <Text style={[styles[variant ?? 'body3'],{color:colors[color ?? "grayDark"]},style]} {...rest}/>
}
