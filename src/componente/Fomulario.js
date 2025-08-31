import {
  Text,
  Modal,
  SafeAreaView,
  StyleSheet,
  View,
  TextInput,
  ScrollView,
  Pressable,
} from "react-native";
import React from "react";


export default function Formulario({ modalVisible, setModalVisible }) {
  return (
    <Modal animationType="fade" visible={modalVisible}>
      <SafeAreaView style={styles.container}>
        <ScrollView >
        <Text style={styles.titulo}>
          Nueva {""} <Text style={styles.tituloBold}>Cita</Text>{" "}
        </Text>
        <View style={styles.field}>
          <Text style={styles.label}>Nombre Paciente</Text>
          <TextInput style={styles.input} placeholder="Paciente"/>
        </View>
        <View style={styles.field}>
          <Text style={styles.label}>Nombre del Propietario</Text>
          <TextInput style={styles.input} placeholder="Sintomas"/>
        </View>
        <View style={styles.field}>
          <Text style={styles.label}>Correo</Text>
          <TextInput style={styles.input} placeholder="Sintomas"/>
        </View>
        <View style={styles.field}>
          <Text style={styles.label}>Telefono</Text>
          <TextInput style={styles.input} placeholder="Sintomas"/>
        </View>
        <View style={styles.field}>
          <Text style={styles.label}>Síntomas</Text>
          <TextInput style={styles.input} placeholder="Sintomas"/>
        </View>

        <Pressable style={styles.bntCerrar} onPress={()=> setModalVisible(false)} >
            <Text style={styles.bntTextCerrar}>Cerrar</Text>
        </Pressable>

      </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#6D28D9",
  },
  titulo: {
    marginTop: 20,
    textAlign: "center",
    fontSize: 50,
    fontWeight: "600",
    color: "#FFF",
  },
  tituloBold: {
    fontWeight: "900",
    color: "#FFF",
  },
field: {
  marginTop: 10,
  marginHorizontal: 30,
},
label: {
  color: "#FFF",
  fontSize: 20,
  fontWeight: "600",
  marginBottom: 10,
  textAlign: "center",

},
input: {
  backgroundColor: "#FFF",
  padding: 15,
  borderRadius: 10,
},

bntCerrar:{
    backgroundColor: "#4A21A1",
    padding: 15,
    marginTop: 30,
    marginHorizontal: 20,
    borderRadius: 10,
},

bntTextCerrar:{
    textAlign: "center",
    color: "#FFF",
    fontSize: 20,
    fontWeight: "900",
    textTransform: "uppercase",
},


});