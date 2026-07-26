import { Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { estilosGlobal } from '../styles/EstilosGlobal'
import { ref, set, update } from 'firebase/database'
import { db } from '../firebase/config'

export default function EditarScreen() {


  const [placa, setPlaca] = useState('')
  const [marca, setMarca] = useState('')
  const [precio, setPrecio] = useState(0)
  const [color, setColor] = useState('')

  function editarAuto() {

    update(ref(db, 'autos/' + placa), {
      marca: marca,
      precio: precio,
      color: color
    });
  }

  return (
    <View>
      <Text>GuardarScreen</Text>

      <TextInput
        placeholder='Ingresar placa'
        style={estilosGlobal.input}
        onChangeText={setPlaca}
        value={placa}
      />
      <TextInput
        placeholder='Ingresar marca'
        style={[estilosGlobal.input, styles.input]}
        onChangeText={setMarca}
        value={marca}
      />

      <TextInput
        placeholder='Ingresar precio'
        style={[estilosGlobal.input, styles.input]}
        onChangeText={(texto) => setPrecio(+ texto)}
        value={precio.toString()}
      />


      <TextInput
        placeholder='Ingresar color'
        style={[estilosGlobal.input, styles.input]}
        onChangeText={setColor}
        value={color}
      />

      <Button title="Guardar" onPress={editarAuto} />

    </View>
  )
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: "#f3c6c6",
  }

})