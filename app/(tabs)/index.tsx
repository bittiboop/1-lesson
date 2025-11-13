import React from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function HomeScreen() {
  const [name, setName] = React.useState('');
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to the Home Screen!</Text>
      <TextInput
        style={{ height: 40, borderColor: 'gray', borderWidth: 1, width: '100%', marginTop: 16, paddingHorizontal: 8, color:"white" }}
        placeholder="Enter your name"
        value={name}
        onChangeText={text => setName(text)}
      />
      <Button title="Greet me" onPress={() => alert(`Hello, ${name}!`)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  input:{
    borderWidth:1,
    padding:10,
    marginVertical:10
  },
  title:{
    color:"white",
    fontSize:24,
    fontWeight:"bold"
  }
});
