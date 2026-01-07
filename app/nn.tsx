import { View, Text,Button,TextInput } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'
import {  useState} from 'react'
import { Background } from '@react-navigation/elements'



export default function nn() {

    const router = useRouter ()
    const [side,setSide]=useState(0)
    const [area,setArea]=useState(0)

    function nnnn() {
        var result = side * 2.54
        setArea(result)
    }
           
  return  (
      <SafeAreaView>
        <View style={{backgroundColor:'#FDFD95',height:'100%'}} >
          <Text style={{textAlign:'center',fontSize:35,fontWeight:300,marginTop:260}}>แปลงค่า</Text>
          <Text style={{fontSize:25,marginTop:1,marginBottom:20,textAlign:'center'}}>นิ้ว :{side}    เซนติเมตร : {area}</Text>          
          <TextInput
            style={{borderWidth: 2 , fontSize:20,marginBottom:30,backgroundColor:'#FFFFFF'}}
            placeholder='กรอกขนาดของนิ้ว'
            value={side.toString()}
            onChangeText={(i) => setSide(Number(i)) }
          />  

        <View style={{gap:10,width:'50%',marginLeft:100}}>

          <Button  color={"#0000FF"} title='คำนวณ' onPress={() => nnnn()}/>
          
          <Button  color={"#0000FF"}  title='กลับหน้าหลัก' onPress={() => router.navigate("/")}/>
        </View> 

        </View>
        </SafeAreaView>
  )
}