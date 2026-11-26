import { Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import { RadioButton } from 'react-native-paper';

import casca from '../css/estilo';

export default function Pergunta1({ navigation, route }) {

  const { nome } = route.params;
  const [escolha, setEscolha] = useState('');
  const [respondido, setRespondido] = useState(false);

  const respostaCerta = 'b';
  const acertou = escolha === respostaCerta;

  const textoCerta = 'Um framework para criar apps de celular com JavaScript e React';
  const explicacao = 'O React Native é um framework que permite criar apps de celular (Android e iOS) usando JavaScript e React, com uma única base de código.';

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
    const pontuacao1 = 0 + (acertou ? 1 : 0);
    navigation.navigate('P2', { nome, pontuacao1 });
  }

  return (
    <View style={casca.fundo}>
      <ScrollView style={casca.rolagem} contentContainerStyle={casca.conteudo}>
        <View style={casca.area}>

          <Text style={casca.titulo}>QUIZ T&A</Text>

          <Text style={casca.numero}>Pergunta 1 de 10</Text>

          <View style={casca.barraFundo}>
            <View style={[casca.barraProgresso, { width: '10%' }]} />
          </View>

          <View style={casca.cartaoPergunta}>
            <Text style={casca.textoPergunta}>O que é o React Native?</Text>
          </View>

          <RadioButton.Group
            value={escolha}
            onValueChange={value => !respondido && setEscolha(value)}>

        <RadioButton.Item label="Uma linguagem de banco de dados" value="a" position="leading" style={[casca.opcao, estiloOpcao('a')]} labelStyle={casca.opcaoTexto} />
        <RadioButton.Item label="Um framework para criar apps de celular com JavaScript e React" value="b" position="leading" style={[casca.opcao, estiloOpcao('b')]} labelStyle={casca.opcaoTexto} />
        <RadioButton.Item label="Um editor de código" value="c" position="leading" style={[casca.opcao, estiloOpcao('c')]} labelStyle={casca.opcaoTexto} />
        <RadioButton.Item label="Um sistema operacional" value="d" position="leading" style={[casca.opcao, estiloOpcao('d')]} labelStyle={casca.opcaoTexto} />
        <RadioButton.Item label="Uma biblioteca de ícones" value="e" position="leading" style={[casca.opcao, estiloOpcao('e')]} labelStyle={casca.opcaoTexto} />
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
