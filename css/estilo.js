import { StyleSheet } from "react-native";
import cores from './cores';

const casca = StyleSheet.create({
  fundo: {
    flex: 1,
    backgroundColor: cores.fundo,
  },

  conteudo: {
    alignItems: 'center',
    padding: 20,
    paddingTop: 48,
    paddingBottom: 40,
  },

  area: {
    width: '100%',
    maxWidth: 500,
  },

   titulo: {
    textAlign: 'center',        
    fontSize: 30,
    fontWeight: '800',
    color: cores.texto,
    backgroundColor: cores.primaria,
    paddingVertical: 10,
    paddingHorizontal: 28,      
    borderRadius: 50,
    overflow: 'hidden',         
    marginBottom: 30,          
  },

  numero: {
    fontSize: 14,
    fontWeight: '600',
    color: cores.primariaClara,
    marginBottom: 8,
  },

  barraFundo: {
    height: 8,
    backgroundColor: '#262626',
    borderRadius: 4,
    marginBottom: 20,
    overflow: 'hidden',
  },

  barraProgresso: {
    height: 8,
    backgroundColor: cores.primaria,
    borderRadius: 4,
  },


  cartaoPergunta: {
    backgroundColor: cores.superficie,
    borderWidth: 1,
    borderColor: cores.borda,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },

  textoPergunta: {
    fontSize: 20,
    fontWeight: '600',
    color: cores.texto,
  },

 
  opcao: {
    backgroundColor: cores.superficie,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: cores.borda,
    marginBottom: 16,
  },

  opcaoTexto: {
    fontSize: 16,
    color: cores.texto,
    textAlign: 'left',
  },

  opcaoSelecionada: {
    borderColor: cores.primaria,
    backgroundColor: cores.primariaFundo,
  },


  opcaoCorreta: {
    borderColor: cores.verde,
    backgroundColor: cores.verdeFundo,
  },

  opcaoErrada: {
    borderColor: cores.vermelho,
    backgroundColor: cores.vermelhoFundo,
  },

  caixaExplicacao: {
    borderWidth: 2,
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
  },

  caixaCerta: {
    borderColor: cores.verde,
    backgroundColor: cores.verdeFundo,
  },

  caixaErrada: {
    borderColor: cores.vermelho,
    backgroundColor: cores.vermelhoFundo,
  },

  explicacaoTitulo: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },

  tituloCerto: {
    color: cores.verde,
  },

  tituloErrado: {
    color: cores.vermelho,
  },

  explicacaoTexto: {
    fontSize: 15,
    lineHeight: 22,
    color: cores.texto,
    marginBottom: 6,
  },


  aviso: {
    textAlign: 'center',
    color: cores.textoSuave,
    marginTop: 4,
    marginBottom: 12,
  },


  botao: {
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

  rolagem: {
    flex: 1,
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

export default casca;