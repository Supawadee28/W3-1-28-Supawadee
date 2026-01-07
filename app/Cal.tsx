import { View, Text ,Button , TextInput} from 'react-native'
import React from 'react'
import { router } from 'expo-router'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'

export default function Cal() {

    const router = useRouter ()
    const [side,setSide]=useState(0)
    const [area,setArea]=useState(0)

    function CalSquare() {
        var result = side * side
        setArea(result)
    }

  return (
    <SafeAreaView>
    
      <View  style={{backgroundColor:'#FDFD95',height:'100%'}}>
      <Text style={{fontSize:30,textAlign:'center',marginBottom:2,marginTop:260}}>คำนวณพื้นที่สี่เหลี่ยมจตุรัส</Text>
      <Text style={{fontSize:25,marginBottom:20,textAlign:'center'}}>ด้าน :{side}    พื้นที่ : {area}</Text>          
      <TextInput
        style={{borderWidth: 2,marginBottom:20,fontSize:20,backgroundColor:'#FFFFFF'}}
        placeholder='กรอกขนาดของด้าน'
        value={side.toString()}
        onChangeText={(i) => setSide(Number(i)) }
      />  
      <View style={{gap:10,width:'50%',marginLeft:100}}>
        <Button  color={"#0000FF"} title='คำนวณ' onPress={() => CalSquare()}/>
      
        <Button  color={"#0000FF"} title='กลับหน้าหลัก' onPress={() => router.navigate("/")}/>
      </View>
      </View>
      
      
    </SafeAreaView>
  )
}