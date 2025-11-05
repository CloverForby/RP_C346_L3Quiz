import { useState } from 'react';
import { Image, Text, StyleSheet, View } from 'react-native';
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import {Picker} from '@react-native-picker/picker';


const QuestionPicker = ({question, image, answers, correct, onValueChange}) => {
  const [isAnswered, isAns] = useState(false);
  var pickerAnswers = [];
  for (let i = 0; i < answers.length; i++) {
        pickerAnswers.push(<Picker.Item label={answers[i]} value={i} />);
  }
  return (
          <>
              <View style={{flexDirection: "row"}}>
                  <FontAwesome6 name={isAnswered ? "exclamation" : "question"} size={20} color="#000000ff" />
                  <Text style={styles.questionHeading}>{question}</Text>
              </View>
              <View style={styles.center}><Image style={styles.img} source={image} /></View>
              <View style={styles.center}>
                <Picker style={styles.pickerinput} onValueChange={(value) => {onValueChange(value); isAns(true)}}>
                  <Picker.Item label="" value="nil" />
                  {pickerAnswers}
                </Picker>
              </View>
              
          </>
          );
}
const styles = StyleSheet.create({
  img: {
    width: 260,
    height: 260,
    borderRadius: 20
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  questionHeading: {
    fontSize: 18,
    marginBottom: 20,
    marginLeft: 30,
    fontWeight: "bold"
  },
  pickerinput:{
    backgroundColor: '#ebebf1ff',
    borderColor: "black",
    borderRadius: 10,
    width: 260,
    marginTop: 20,
    marginBottom: 60
  }
});
export default QuestionPicker