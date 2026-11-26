import { Text, View, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { useState } from 'react';

import estiloNome from '../css/estiloNome';
import cores from '../css/cores';

export default function Nome({ navigation }) {

  const [nome, setNome] = useState('');
  const [focado, setFocado] = useState(false);

  const nomeValido = nome.trim().length > 0;

  function Iniciar() {
    navigation.navigate('P1', { nome: nome.trim() });
  }

  return (
    <KeyboardAvoidingView
      style={estiloNome.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={estiloNome.conteudo}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={estiloNome.titulo}>QUIZ T&A</Text>

        <Text style={estiloNome.pergunta}>Qual é o seu nome?</Text>

        <TextInput
          style={[estiloNome.input, focado && estiloNome.inputFoco]}
          placeholder="Digite seu nome"
          placeholderTextColor={cores.textoSuave}
          value={nome}
          onChangeText={setNome}
          onFocus={() => setFocado(true)}
          onBlur={() => setFocado(false)}
          maxLength={30}
          autoCapitalize="words"
          returnKeyType="done"
          onSubmitEditing={() => nomeValido && Iniciar()}
        />

        <TouchableOpacity
          style={[estiloNome.botao, !nomeValido && estiloNome.botaoDesabilitado]}
          disabled={!nomeValido}
          activeOpacity={0.8}
          onPress={Iniciar}
        >
          <Text style={estiloNome.botaoTexto}>Iniciar quiz</Text>
        </TouchableOpacity>
      </ScrollView>

      <Text style={estiloNome.rodape}>
        Todos os direitos reservados @2026
      </Text>
    </KeyboardAvoidingView>
  );
}
