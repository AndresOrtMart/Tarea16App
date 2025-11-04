import {View, Text, Image, StyleSheet} from "react-native";
import { router } from "expo-router";

export default function Index()
{

	return (
		<View style={styles.container}>
			<Text style={styles.titulo}>CrepaMania</Text>
			<Text style={styles.nombre}>Santiago Gutierrez Morales</Text>
			<Text style={styles.nombre}>Andres Ortega Martinez</Text>
		</View>
	)
}

const styles=StyleSheet.create({
	container:{
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
	},

	titulo: {
		fontWeight: "bold",
		fontSize: 40, 
		marginBottom: 20,
 	 },
  
	nombre: {
		fontWeight: "bold",
		fontSize: 24, 
		marginVertical: 5,
  	}

});


