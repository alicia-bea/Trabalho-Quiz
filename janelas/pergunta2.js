import { Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import { RadioButton } from 'react-native-paper';

import casca from '../css/estilo';

export default function Pergunta2({ navigation, route }) {

  const { nome, pontuacao1 } = route.params;
  const [escolha, setEscolha] = useState('');
  const [respondido, setRespondido] = useState(false);

  const respostaCerta = 'c';
  const acertou = escolha === respostaCerta;

  const textoCerta = 'useState';
  const explicacao = 'O useState é o hook do React que guarda o estado de um componente. Ele devolve o valor atual e uma função para atualizá-lo, e a tela é redesenhada quando o valor muda.';

  function estiloOpcao(valor) {
    if (!respondido) {
      return valor === escolha ? casca.opcaoSelecionada : null;
    }
    if (valor === respostaCerta) return casca.opcaoCorreta;
    if (valor === escolha) return casca.opcaoErrada;
    return null;
  }

  function Confirmar() {
    setRespondido(true);
  }

  function Avancar() {
    const pontuacao2 = pontuacao1 + (acertou ? 1 : 0);
    navigation.navigate('P3', { nome, pontuacao2 });
  }

  return (
    <View style={casca.fundo}>
      <ScrollView style={casca.rolagem} contentContainerStyle={casca.conteudo}>
        <View style={casca.area}>

          <Text style={casca.titulo}>QUIZ T&A</Text>

          <Text style={casca.numero}>Pergunta 2 de 10</Text>

          <View style={casca.barraFundo}>
            <View style={[casca.barraProgresso, { width: '20%' }]} />
          </View>

          <View style={casca.cartaoPergunta}>
            <Text style={casca.textoPergunta}>Qual hook do React guarda o estado de um componente?</Text>
          </View>

          <RadioButton.Group
            value={escolha}
            onValueChange={value => !respondido && setEscolha(value)}>

        <RadioButton.Item label="useRoute" value="a" position="leading" style={[casca.opcao, estiloOpcao('a')]} labelStyle={casca.opcaoTexto} />
        <RadioButton.Item label="useStyle" value="b" position="leading" style={[casca.opcao, estiloOpcao('b')]} labelStyle={casca.opcaoTexto} />
        <RadioButton.Item label="useState" value="c" position="leading" style={[casca.opcao, estiloOpcao('c')]} labelStyle={casca.opcaoTexto} />
        <RadioButton.Item label="useData" value="d" position="leading" style={[casca.opcao, estiloOpcao('d')]} labelStyle={casca.opcaoTexto} />
        <RadioButton.Item label="useLink" value="e" position="leading" style={[casca.opcao, estiloOpcao('e')]} labelStyle={casca.opcaoTexto} />
          </RadioButton.Group>

          {escolha === '' && (
            <Text style={casca.aviso}>Selecione uma resposta para continuar</Text>
          )}

          {respondido && (
            <View style={[casca.caixaExplicacao, acertou ? casca.caixaCerta : casca.caixaErrada]}>
              <Text style={[casca.explicacaoTitulo, acertou ? casca.tituloCerto : casca.tituloErrado]}>
                {acertou ? 'Resposta correta!' : 'Resposta incorreta'}
              </Text>
              {!acertou && (
                <Text style={casca.explicacaoTexto}>
                  A resposta certa era: {textoCerta}.
                </Text>
              )}
              <Text style={casca.explicacaoTexto}>{explicacao}</Text>
            </View>
          )}

          <TouchableOpacity
            style={[casca.botao, escolha === '' && casca.botaoDesabilitado]}
            disabled={escolha === ''}
            activeOpacity={0.8}
            onPress={respondido ? Avancar : Confirmar}
          >
            <Text style={casca.botaoTexto}>
              {respondido ? 'Avançar' : 'Confirmar'}
            </Text>
          </TouchableOpacity>

        </View>
      </ScrollView>

      <Text style={casca.rodape}>
        Todos os direitos reservados @2026
      </Text>
    </View>
  );
}
