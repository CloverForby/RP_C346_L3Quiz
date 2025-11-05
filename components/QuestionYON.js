import { Image, Text, StyleSheet, View } from 'react-native';
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import {Picker} from '@react-native-picker/picker';


const QuestionYON = ({question, image, correct}) => {
  return (
          <>
              <View style={{flexDirection: "row", marginTop: 30}}>
                  <FontAwesome6 name= "sailboat" size={20} color="#000000ff" />
                  <Text>{question}</Text>
              </View>
              <View style={styles.centerImg}><Image style={styles.img} source={image} /></View>
              <Picker onValueChange={(value) => usertype = value}>
                
              </Picker>
          </>
          );
}
const styles = StyleSheet.create({
  img: {
    width: 260,
    height: 260
  },
  centerImg: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
export default QuestionYON