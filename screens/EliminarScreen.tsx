import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { estilosGlobal } from '../styles/EstilosGlobal'
import { db } from '../firebase/config';
import { ref, remove } from 'firebase/database';


export default function EliminarScreen() {

  const [placa, setPlaca] = useState("")

  function eliminarAuto() {
    Alert.alert("ADVERTENCIA", "¿Está seguro de eliminar el auto con placa " + placa + "?",[
  {
    text:"borrar",
    onPress: () =>  remove(ref(db, 'placa/' + placa))
  },
  {
    text:"Cancelar"
  }
    ])
   
  }
  return (
    <View>
      <Text>EliminarScreen</Text>
      <TextInput
        placeholder='Ingresar placa'
        style={estilosGlobal.input}
        onChangeText={setPlaca}
      />

      <Button
        onPress={eliminarAuto}
        title="Eliminar" color="red"
        />

        
    </View>
  )
}

const styles = StyleSheet.create({})