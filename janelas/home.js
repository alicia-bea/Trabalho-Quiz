import { Text, View, TouchableOpacity, ScrollView} from 'react-native';
import estiloHome from '../css/estiloHome';

import FontAwesome from '@expo/vector-icons/FontAwesome';


export default function Home({ navigation }) {


  return (

   
    <View style={estiloHome.container}>

          <View style={estiloHome.conteudo}>

          <Text style={estiloHome.titulo}>QUIZ T&A</Text>

            <Text style={estiloHome.subtitulo}>
              Teste seus conhecimentos{'\n'}e descubra quanto você sabe.
          </Text>

          <View style={estiloHome.chips}>
        <View style={estiloHome.chip}>
          <FontAwesome name="list-ol" size={14} color="#fff" />
          <Text style={estiloHome.chipTexto}>10 perguntas</Text>
        </View>
        <View style={estiloHome.chip}>
          <FontAwesome name="trophy" size={14} color="#fff" />
          <Text style={estiloHome.chipTexto}>Pontuação no final</Text>
        </View>
      </View>



      <TouchableOpacity style={estiloHome.botao} activeOpacity={0.8} onPress={() => navigation.navigate('Nome')}>
        <FontAwesome name="play" size={40}  color="#fff" style={estiloHome.iconePlay}/>
      </TouchableOpacity>

      <Text style={estiloHome.botaoTexto}>Começar</Text>
        <View style={estiloHome.tracinho} />

      </View>

      <Text style={estiloHome.rodape}>
        Todos os direitos reservados @2026
      </Text>
 
    </View>

  ); 
}


