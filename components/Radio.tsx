import { useThemeColors } from "@/hooks/useThemeColors";
import { StyleSheet, View } from "react-native";

type Props={
    checked:boolean
}

export function Radio({checked}:Props){
    const colors = useThemeColors();
    return <View style={[styles.radio,{backgroundColor:colors.tint}]}>
        {checked &&<View style={[styles.radioInner,{backgroundColor:colors.tint}]}/>}
    </View>
}
const styles=StyleSheet.create({
    radio:{
        width:16,
        height:16,
        borderStyle:'solid',
        borderWidth:1,
        borderRadius:14,
        alignItems:'center',
        justifyContent:'center'
    },
    radioInner:{
        borderRadius:6,
        width:6,
        height:6
    }
})