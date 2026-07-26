import { Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { estilosGlobal } from '../styles/EstilosGlobal'
import { getDatabase, ref, set } from 'firebase/database'
import { db } from '../firebase/config'


export default function GuardarScreen() {

const [placa, setPlaca] = useState('')
const [marca, setMarca] = useState('')
const [precio, setPrecio] = useState(0)
const [color, setColor] = useState('')

function guardarAuto() {

  set(ref(db, 'autos/' + placa), {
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
style={estilosGlobal.input}
onChangeText={setMarca}
value={marca}
/>

<TextInput
placeholder='Ingresar precio'
style={estilosGlobal.input}
onChangeText={(texto)=> setPrecio(+ texto)}
value={precio.toString()}
/>


<TextInput
placeholder='Ingresar color'
style={estilosGlobal.input}
onChangeText={setColor}
value={color}
/>

<Button title="Guardar" onPress={guardarAuto}/>

    </View>
  )
}

const styles = StyleSheet.create({})