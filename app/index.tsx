import { View, Text, Button} from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'

export default function App() {
    
    const router=useRouter()


  return (
    <View style={{backgroundColor:'#FDFD95',height:'100%',alignItems:'center'}}>

    <View>
      <Text style={{marginTop:250,textAlign:'center',fontSize:40,fontWeight:400,marginBottom:5}}>App</Text>
      <Button color={"#0000FF"} title='หน้าคำนวณพื้นที่สี่เหลี่ยมจตุรัส' onPress={() => router.navigate("/Cal")}/>

       <Text style={{textAlign:'center',marginTop:20,fontSize:40,fontWeight:500, marginBottom:5}}>แปลง</Text>
      <Button color={"#0000FF"} title='หน้าแปลงนิ้วเป็นเชนติเมตร' onPress={() => router.navigate("/nn")}/>

    </View>

    </View>
  
   



  )
}