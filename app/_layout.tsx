import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";

const queryClient = new QueryClient()// Obligatoire lorsqu'on utilise react query

export default function RootLayout() {
  return <QueryClientProvider client={queryClient}>
      <Stack 
  screenOptions={{
    headerShown: false//pour ne pas afficher le header par defaut
  }}/>
  </QueryClientProvider>
}
