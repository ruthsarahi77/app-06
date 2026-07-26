import { ActivityIndicator, Alert, FlatList, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { Activity, useEffect, useState } from 'react'
import { onValue, ref } from 'firebase/database';
import { db } from '../firebase/config';
import { estilosGlobal } from '../styles/EstilosGlobal';

export default function LeerScreen() {
  const [autos, setAutos] = useState([]);
  const [auto, setAuto] = useState([]);
  const [placa, setPlaca] = useState("");

  /////////////// LEER LISTA DE AUTOS de la base de datos, y mostrarla en la pantalla
  useEffect(() => {
    leerAutos()
  }, [])

  function leerAutos() {
    const starCountRef = ref(db, 'autos/'); //si le pongo + placa, me va a leer solo el auto con esa placa, si no le pongo nada, me va a leer todos los autos
    onValue(starCountRef, (snapshot) => {
      const data = snapshot.val();

      //TRANSFORMACIÓN A UN ARRAY de objetos para poder mapearlo y mostrarlo en la pantalla
      const tempArray: any = Object.keys(data).map((placa) => ({
        placa, ...data[placa] //...data[placa] crea el campo placa y se anexa la placa
      }))
      setAutos(tempArray)

    });
  }

  ///////////////////////////////////////////////////////
  //// LEER UN SOLO AUTO

  useEffect(() => {
    leerAuto()
  }, [placa])


  function leerAuto() {
    const starCountRef = ref(db, 'autos/' + placa);
    onValue(starCountRef, (snapshot) => {
      const data = snapshot.val();

      setAuto(data)
      //console.log(auto)
    });
  }


/////////////////
type Auto={
  placa: String,
  marca: String,
  price:number
}

  return (
    <View>
      <Text>Ventana Leer</Text>
      <TextInput
        placeholder='Ingrese la placa'
        style={estilosGlobal.input}
        onChangeText={setPlaca}
      />


      {
        auto == null
          ? <ActivityIndicator size={60} />
          : <View>
            <Text>Marca: {auto.marca}</Text>
            <Text>Precio: {auto.price}</Text>
            </View>
}


            <View style={estilosGlobal.linea} />

            <FlatList
              data={autos}
              renderItem={({ item }) => //agregar el componente funcional que va a renderizar cada item del array
                <Text>{item.placa} - {item.marca}</Text>
              }
            />
          </View>
  )
}
const styles = StyleSheet.create({ })