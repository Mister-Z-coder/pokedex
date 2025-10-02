import { Shadows } from "@/constants/Shadows";
import { useThemeColors } from "@/hooks/useThemeColors";
import { View, ViewProps, ViewStyle } from "react-native";

type Props = ViewProps //ViewProps (fournis par react-native) contient déjà une prop children?: ReactNode

export function Card({style,...rest}:Props){
    const colors=useThemeColors();

    return <View style={[style, styles,{backgroundColor:colors.grayWhite}]} {...rest}/>
}

const styles={
    overflow:'hidden',
    borderRadius:8,
    ...Shadows.dp2
} satisfies ViewStyle //Pour la validation des propriétés