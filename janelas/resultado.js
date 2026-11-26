import { Text, View, TouchableOpacity } from 'react-native';
import estiloResultado from '../css/estiloResultado';

import FontAwesome from '@expo/vector-icons/FontAwesome';

function mensagemFinal(pontos) {
  if (pontos === 10) return 'Pontuação máxima, incrível!';
  if (pontos >= 7) return 'Mandou muito bem!';
  if (pontos >= 4) return 'Bom resultado, dá para melhorar!';
  return 'Continue estudando, você chega lá!';
}

export default function Resultado({ navigation, route }) {
  const { nome, pontuacao10 } = route.params;

  return (
    <View style={estiloResultado.container}>

      <View style={estiloResultado.conteudo}>

        <FontAwesome name="trophy" size={80} color="#fff" style={estiloResultado.icone} />

        <Text style={estiloResultado.titulo}>Fim do quiz!</Text>
        <View style={estiloResultado.tracinho} />

        <Text style={estiloResultado.parabens}>
          Parabéns, {nome}!{'\n'}{mensagemFinal(pontuacao10)}
        </Text>

        <View style={estiloResultado.cartao}>
          <Text style={estiloResultado.rotulo}>Sua Pontuação</Text>
          <Text style={estiloResultado.pontuacao}>{pontuacao10}</Text>
          <Text style={estiloResultado.acertos}>de 10 perguntas</Text>
        </View>

        <TouchableOpacity
          style={estiloResultado.botao}
          activeOpacity={0.8}
          onPress={() => navigation.popToTop()}>

          <Text style={estiloResultado.botaoTexto}>Jogar Novamente</Text>
        </TouchableOpacity>

      </View>

      <Text style={estiloResultado.rodape}>
        Todos os direitos reservados @2026
      </Text>

    </View>
  );
}
