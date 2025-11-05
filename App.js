import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Button, Alert} from 'react-native';
import QuestionPicker from './components/QuestionPicker';
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";

var images = {
  "toby" : require('./imgs/toby.png'),
  "rws" : require('./imgs/rws.jpg'),
  "xbox" : require('./imgs/xbox.jpg')
}
var questions = [
  {
    "qn" : "Who is this developer?",
    "poss" : ["Eric Barone", "Toby Fox","Tim Schafer"],
    "img" : images.toby,
    "cor" : 1,
    "ans" : "nil"
  },
  {
    "qn" : "Which game made this company controversial?",
    "poss" : ["Postal 1", "Postal 2", "Postal 4", "All of them"],
    "img" : images.rws,
    "cor" : 3,
    "ans" : "nil"
  },
  {
    "qn" : "Is XBOX a valid console series?",
    "poss" : ["True", "False"],
    "img" : images.xbox,
    "cor" : 1,
    "ans" : "nil"
  }
]

//gamepad
export default function App() {
  var quests = [];
  for (let i = 0; i < questions.length; i++) {
    var qn = questions[i];
    quests.push(<QuestionPicker key={i} question={qn.qn} answers={qn.poss} image={qn.img} onValueChange={(value) => UserPicked(i, value)}/>);
  }
  return (
    <ScrollView style={styles.body}>
      <View style={styles.header}>
        <FontAwesome6 name="gamepad" size={20} color="#000000ff" />
        <View style={{width: 10}}></View>
        <Text style={styles.headertext}>Gamedev Quiz</Text>
      </View>
      <View style={styles.content}>
        <StatusBar style="auto" />
        {quests}
        <Button onPress={formResponse} title="Submit"/>
        <View style={styles.weirdPadding}></View>
      </View>
    </ScrollView>
  );
}

function UserPicked(qnId, ans){
  questions[qnId]["ans"] = ans;
}


function formResponse(){
  var toastMessage = validateAns();
  Alert.alert(toastMessage)
}

function validateAns(){
  var score = 0;
  var max_score = questions.length;
  for (let i = 0; i < questions.length; i++) {
    var qn = questions[i];
    if (qn["ans"] == "nil"){
      return "Please answer all questions"
    }
    if (qn["cor"] == qn["ans"]){
      score += 1;
    }
  }

  if (score == max_score){
    return `${score} / ${max_score}, Amazing!`
  } else {
    return `${score} / ${max_score}, Could be better.`
  }
}

const styles = StyleSheet.create({
  body: {
    backgroundColor: '#fff',
  },
  content: {
    paddingLeft: "30",
    paddingRight: "30",
  },
  header: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: 'center',
    fontWeight: "bold",
    backgroundColor: '#8a8aadff',
    height: 100,
    paddingTop: 50,
    marginBottom: 30
  },
  headertext : {
    fontSize: 20,
    fontWeight: "bold"
  },
  weirdPadding:{
    height: "100",
  },
  button:{
    marginTop: 30,
    backgroundColor: "red"
  }
});
