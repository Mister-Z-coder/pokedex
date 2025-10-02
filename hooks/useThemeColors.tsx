import { Colors } from "@/constants/Colors";
import { useColorScheme } from "react-native";

export function useThemeColors(){
    //recuperer le theme actuel (clair ou sombre)
    const theme = useColorScheme() ?? 'light';
    return Colors[theme];
}