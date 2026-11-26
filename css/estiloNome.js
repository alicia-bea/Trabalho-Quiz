import { StyleSheet } from "react-native";
import cores from './cores';

const estiloNome = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: cores.fundo,
  },

  conteudo: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },

  titulo: {
    fontSize: 30,
    fontWeight: '800',
    color: cores.texto,
    letterSpacing: 4,
    textAlign: 'center',
    borderWidth: 3,
    borderColor: cores.primaria,
    borderRadius: 50,
    paddingVertical: 8,
    paddingLeft: 24,
    paddingRight: 20,
    overflow: 'hidden',
    marginBottom: 32,
  },

  pergunta: {
    fontSize: 22,
    fontWeight: '600',
    color: cores.texto,
    textAlign: 'center',
    marginBottom: 20,
  },

  input: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: cores.superficie,
    borderWidth: 2,
    borderColor: cores.borda,
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 18,
    color: cores.texto,
    marginBottom: 24,
  },

  inputFoco: {
    borderColor: cores.primaria,
  },

  botao: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: cores.primaria,
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: 'center',
  },

  botaoDesabilitado: {
    backgroundColor: cores.primariaFundo,
  },

  botaoTexto: {
    color: cores.texto,
    fontSize: 18,
    fontWeight: '600',
  },

  rodape: {
    textAlign: 'center',
    fontSize: 13,
    color: cores.textoSuave,
    backgroundColor: cores.fundo,
    borderTopWidth: 1,
    borderTopColor: cores.borda,
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
});

export default estiloNome;
