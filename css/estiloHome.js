import { StyleSheet } from "react-native";
import cores from './cores';

const estiloHome = StyleSheet.create({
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

  circuloTopo: {
    position: 'absolute',
    top: -110,
    right: -110,
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: 'rgba(139,127,214,0.18)',
  },

  circuloBaixo: {
    position: 'absolute',
    bottom: -100,
    left: -100,
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: 'rgba(139,127,214,0.12)',
  },

  circuloMeio: {
    position: 'absolute',
    top: 140,
    left: 30,
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: 'rgba(139,127,214,0.08)',
  },


  iconeCirculo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(139,127,214,0.15)',
    borderWidth: 2,
    borderColor: cores.primaria,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
  },


  titulo: {
    fontSize: 40,
    fontWeight: '800',
    color: cores.texto,
    letterSpacing: 6,
    textAlign: 'center',
    borderWidth: 3,
    borderColor: cores.primaria,
    borderRadius: 50,
    paddingVertical: 10,
    paddingLeft: 30,
    paddingRight: 24,
    overflow: 'hidden',
  },

  tracinho: {
    width: 74,
    height: 4,
    borderRadius: 3,
    backgroundColor: cores.primaria,
    marginTop: 12,
  },

  subtitulo: {
    fontSize: 18,
    lineHeight: 26,
    color: '#D4D4D4',
    textAlign: 'center',
    marginTop: 18,
    marginBottom: 28,
  },



  chips: {
    flexDirection: 'row',
    marginBottom: 48,
  },

  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: cores.superficie,
    borderWidth: 1,
    borderColor: cores.borda,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    marginHorizontal: 6,
  },

  chipTexto: {
    color: cores.texto,
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
  },



  botaoAnel: {
    width: 144,
    height: 144,
    borderRadius: 72,
    backgroundColor: 'rgba(220,38,38,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  botao: {
    width: 108,
    height: 108,
    borderRadius: 54,
    backgroundColor: cores.primaria,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 10,
    shadowColor: cores.primaria,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 16,
  },

  iconePlay: {
    marginLeft: 6,
  },

  botaoTexto: {
    marginTop: 20,
    fontSize: 20,
    fontWeight: '700',
    color: cores.texto,
    letterSpacing: 1,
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

export default estiloHome;