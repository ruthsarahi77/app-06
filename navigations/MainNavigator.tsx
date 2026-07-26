import { NavigationContainer } from '@react-navigation/native';
import GuardarScreen from '../screens/GuardarScreen';
import EliminarScreen from '../screens/EliminarScreen';
import LeerScreen from '../screens/LeerScreen';
import EditarScreen from '../screens/EditarScreen';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';

const Top = createMaterialTopTabNavigator()

//TOP TAB

function MyTop(){
    return(
        <Top.Navigator>
            <Top.Screen name='Guardar' component={GuardarScreen}/>
            <Top.Screen name='Editar' component={EditarScreen}/>
            <Top.Screen name='Leer' component={LeerScreen}/>
            <Top.Screen name='Eliminar' component={EliminarScreen}/>
        </Top.Navigator>
    )
}

export default function MainNavigator() {
    return (
 <NavigationContainer>
            <MyTop/>
        </NavigationContainer>
    );
}


