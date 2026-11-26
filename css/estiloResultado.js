import { StyleSheet } from "react-native";
import cores from './cores';

const estiloResultado = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: cores.fundo,
  },

  // área central (fica acima do rodapé)
  conteudo: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },

  icone: {
    marginBottom: 16,
  },

  titulo: {
    fontSize: 36,
    fontWeight: 'bold',
    color: cores.texto,
  },

  tracinho: {
    width: 190,
    height: 4,
    borderRadius: 3,
    backgroundColor: cores.primaria,
    marginTop: 12,
  },

  parabens: {
    fontSize: 22,
    fontWeight: '600',
    color: cores.primariaClara,
    textAlign: 'center',
    marginTop: 16,
  },

  acertos: {
    fontSize: 16,
    color: cores.textoSuave,
    marginTop: 6,
  },

  cartao: {
    backgroundColor: cores.superficie,
    borderWidth: 2,
    borderColor: cores.primaria,
    borderRadius: 20,
    paddingVertical: 24,
    paddingHorizontal: 40,
    marginTop: 32,
    marginBottom: 40,
    alignItems: 'center',
    elevation: 8,
    shadowColor: cores.primaria,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
  },

  rotulo: {
    fontSize: 16,
    color: cores.textoSuave,
  },

  pontuacao: {
    fontSize: 64,
    fontWeight: 'bold',
    color: cores.primariaClara,
  },

  botao: {
    backgroundColor: cores.primaria,
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 30,
  },

  botaoTexto: {
    fontSize: 18,
    fontWeight: '600',
    color: cores.texto,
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

export default estiloResultado;