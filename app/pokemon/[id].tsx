import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function Pokemon() {
    const params = useLocalSearchParams();

  return (
    <View>
      <Text>Pokemon {params.id}</Text>
    </View>
  )
}

const styles = StyleSheet.create({})