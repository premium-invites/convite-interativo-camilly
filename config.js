/* ===========================================================================
   PREMIUM INVITES STUDIO — CONFIG.JS MESTRE v1.8.3 — EDITOR + PREVIEW + RSVP SUPABASE
   PARA NOVO CLIENTE: edite SOMENTE este config.js e substitua as artes.
   NÃO precisa editar o index.html e NÃO coloque nome do repositório aqui.

   Passos rápidos:
   1) Dados, links e WhatsApp.
   2) Ativar/desativar telas em funcionalidades.
   3) Trocar os arquivos da pasta assets/ (mesmos nomes).
   4) Se os botões já estiverem desenhados na arte, use estilo "invisivel".
   5) Para ajustar POSIÇÕES e APARÊNCIA, abra o site com ?editor=1.
   6) No editor, use "Somente área de clique" para botões já desenhados na arte.
   7) Copie os dois blocos (hotspots e aparenciaBotoes) gerados pelo editor.
   8) WhatsApp: troque assets/preview-whatsapp.jpg (JPEG 1200x630).
      Publicando por GitHub Pages (Deploy from a branch), as tags são geradas pelo Jekyll.
      O endereço do repositório é detectado automaticamente; não edite o index.html.
   =========================================================================== */
window.CONFIG = {
  // 1. IDENTIDADE DO EVENTO
  nome: "Camilly",
  idade: "", // PENDENTE: não presumir idade
  dataEvento: "2027-04-17T17:00:00-03:00", // ISO com fuso do local do evento
  local: "Rua Horácio Manoel Vieira, 443, Jardim Paulista, Guarulhos/SP",

  // 2. CONTATOS E LINKS (substituir os exemplos, não reutilizar dados de clientes)
  whatsapp: {
    numero: "5511940712549", // PENDENTE: DDI + DDD + número, somente dígitos
    mensagem: "Olá, gostaria de confirmar minha presença no aniversário da Camilly.",
    mensagemRecusa: "Olá! Agradeço pelo convite, mas infelizmente não poderei comparecer ao aniversário da Camilly."
  },
  mapa: "https://www.google.com/maps/search/?api=1&query=Rua%20Hor%C3%A1cio%20Manoel%20Vieira%2C%20443%2C%20Jardim%20Paulista%2C%20Guarulhos%2FSP%2C%20Brasil", // busca pelo endereço da arte; conferir o ponto antes de publicar
  contatoStudio: {
    numero: "5588988692212", // WhatsApp do estúdio para o pop-up Info
    mensagem: "Olá, vim pelo convite da Camilly e gostaria de conhecer os convites da Premium Invites."
  },
  album: {
    ativo: false, // true APENAS quando o álbum tiver sido contratado
    link: "album/" // caminho relativo: funciona em qualquer repositório GitHub Pages
  },

  // 3. RSVP: versão Camille usa exclusivamente WhatsApp nas duas escolhas.
  // Não ativar lista Supabase nesta edição; integração com página visual será futura.
  // Lista Supabase não integrada às páginas visuais nesta edição.
  // Os dados do banco e a autorização da cliente são configurados separadamente
  // no Supabase (consulte INSTRUCOES-DE-USO.md (fora do site)).
  // Navegação v1.8.2: opções independentes, sem alterar RSVP ou álbum.
  navegacao: {
    abrirLinksNaMesmaAba: true,
    pausarMusicaEmSegundoPlano: true,
    retomarMusicaAoVoltar: true,
    preservarEstadoDoConvite: true,
    repetirAnimacaoAoVoltar: false
  },

  confirmacao: {
    usarListaSupabase: false,  // manter false: esta edição específica usa WhatsApp
    eventoId: "camille-17-04-2027",  // deve corresponder a rsvp_eventos.evento_id
    supabaseUrl: "https://fzmwqtfcjxqmblraoxoc.supabase.co",  // MESMO PROJETO do Premium Invites
    supabasePublishableKey: "sb_publishable_jahCYyiTSKOCXw9vhEwfkA_oizjGWw5", // publicável; nunca chave secreta
    funcao: "rsvp-v18",             // nome da Edge Function publicada no Supabase
    painel: "painel-confirmacoes.html", // acesso direto via link secreto gerado em SQL 04
    reconhecerNavegador: true, // FIXO nesta versão: token local por navegador/evento
    bloquearNovoCadastro: true, // FIXO nesta versão: bloqueio de novo nome
    permitirAlterarResposta: true,
    permitirEditarNome: false, // FIXO nesta versão: nome imutável após confirmação
    permitirAcompanhantes: true,
    coletarFaixaEtaria: true, // premium: deve coincidir com SQL; false + funcao rsvp para legado
    semLimiteAcompanhantes: false, // true = livre; false = usar maxAcompanhantes (0–20)
    maxAcompanhantes: 3,       // adicionais ao titular; 0 a 20, replicar no SQL
    exigirNomeAcompanhantes: true,
    exigirParentescoAcompanhantes: true
  },

  // E-MAIL: no arquivo 02-CONFIGURAR-NO-SUPABASE/03-configurar-notificacoes-email.sql,
  // edite v_ativo := true/false e o destinatario. Isso NÃO vai no config.js público.

  // 4. ATIVAR OU DESATIVAR FUNÇÕES
  // INFO é SEMPRE ATIVO por padrão e não precisa estar aqui.
  funcionalidades: {
    carta: true,
    video: true,       // requer assets/video.mp4
    musica: true,      // requer assets/musica.m4a ou MP3 real (ver INSTRUCOES-DE-USO.md)
    confirmar: true,
    localizacao: true,
    manual: true,
    dresscode: true,
    presentes: true,
    contagem: false,
    pix: true
  },

  // 5. ARQUIVOS DAS ARTES (troque-os preservando os nomes para facilitar)
  artes: {
    carta: "assets/carta.webp",
    principal: "assets/principal.webp",
    manual: "assets/manual.webp",
    dresscode: "assets/dresscode.webp",
    presentes: "assets/presentes.webp",
    info: "assets/info.webp",
    confirmacao: "assets/confirmacao.webp",
    localizacao: "assets/localizacao.webp",
    // IMPORTANTE iPhone: o formato do arquivo deve corresponder à extensão.
    // Padrão recomendado: AAC-LC em contêiner M4A. MP3 real também funciona.
    // NUNCA renomear um M4A para .mp3 nem o contrário sem verificar o formato.
    musica: "assets/musica.mp3", // use MP3 verdadeiro, nunca M4A renomeado
    video: "assets/video.mp4",
    previewWhatsApp: "assets/preview-whatsapp.jpg" // arquivo para compartilhar como imagem
  },

  // PRÉVIA DO WHATSAPP: o Jekyll do GitHub Pages prepara as metatags
  // no HTML publicado, sem Actions ou configurações extras por cliente.
  // Nome técnico da imagem: assets/preview-whatsapp.jpg (1200x630 JPEG).
  // O título da prévia usa o NOME DO REPOSITÓRIO e a descrição é padronizada.
  // Nome, WhatsApp e links do convite continuam neste config.js.

  // 6. APARÊNCIA — APENAS CORES E EFEITOS, ARTES SÃO LIVRES
  tema: {
    corFundo: "#104052",
    corDestaque: "#e7c76f",
    corTexto: "#ffffff",
    vidro: "rgba(255,255,255,.17)",
    bordaVidro: "rgba(255,255,255,.55)"
  },
  principal: {
    // "invisivel" = áreas clicáveis sobre botões desenhados na própria arte.
    // "glass" = mostra botões Liquid Glass gerados pelo index.html.
    estiloBotoes: "invisivel", // padrão do MASTER: botões já desenhados na arte
    // "automatico" organiza 3, 4 ou 5 botões; "manual" usa posições abaixo.
    layout: "manual", // obrigatório para posições arrastadas no ?editor=1
    mostrarRotulos: true,
    tamanhoGlass: 23, // % de largura; sempre quadrado visual
    topoGlass: 61,    // % de altura onde começa o grupo de botões
    infoEstilo: "invisivel" // botão i continua CLICÁVEL, mas só a arte é visível
  },

  // 7. CONTAGEM REGRESSIVA
  contagem: {
    textoFinal: "A festa começou!",
    corTexto: "#ffffff"
  },

  // 8. PIX (botão em tela de presentes ou na página principal)
  pix: {
    chave: "54216088830", // somente se funcionalidade pix estiver ativa
    tela: "presentes", // "presentes" ou "principal"
    texto: "Copiar chave Pix"
  },

  // 9. MÚSICA E VÍDEO
  midia: {
    volume: 0.5,
    videoMudo: true,  // recomendado: a trilha é a música acima, não o áudio do vídeo
    mostrarPularVideo: true
  },

  // 10. ÁREAS CLICÁVEIS - PORCENTAGEM DE 0 a 100 DA ARTE 9:16
  // Com layout automático, as posições principais são geradas conforme as
  // funcionalidades ativas. Com layout manual, vale o que está abaixo.
  // O editor ?editor=1 permite ARRASTAR e REDIMENSIONAR, depois COPIAR O CÓDIGO.
  // Nenhuma destas posições precisa ser alterada para os botões Glass automáticos.
  // Copie estes dois blocos e substitua os correspondentes no config.js.
// IMPORTANTE: mantenha principal.layout: "manual" para respeitar as posições editadas.
// Copie estes dois blocos e substitua os correspondentes no config.js.
// IMPORTANTE: mantenha principal.layout: "manual" para respeitar as posições editadas.
// Copie estes dois blocos e substitua os correspondentes no config.js.
// IMPORTANTE: mantenha principal.layout: "manual" para respeitar as posições editadas.
hotspots: {
  "confirm": {
    "left": 11.3,
    "top": 48.4,
    "width": 25.1,
    "height": 14.3
  },
  "map": {
    "left": 37.1,
    "top": 48.4,
    "width": 25.2,
    "height": 14.3
  },
  "gift": {
    "left": 62.9,
    "top": 48.4,
    "width": 25.2,
    "height": 14.3
  },
  "dress": {
    "left": 50.1,
    "top": 62.3,
    "width": 25.5,
    "height": 14.4
  },
  "manual": {
    "left": 23,
    "top": 62.3,
    "width": 25.7,
    "height": 14.4
  },
  "info": {
    "left": 43.7,
    "top": 84.6,
    "width": 12.1,
    "height": 6.8
  },
  "album": {
    "left": 38,
    "top": 80,
    "width": 24,
    "height": 13.5
  },
  "pix": {
    "left": 20.42,
    "top": 71.42,
    "width": 58.16,
    "height": 5.66
  },
  "voltarManual": {
    "left": 20.02,
    "top": 77.87,
    "width": 58.57,
    "height": 7.11
  },
  "voltarDress": {
    "left": 20.02,
    "top": 75.75,
    "width": 59.56,
    "height": 7.33
  },
  "voltarPresentes": {
    "left": 24.18,
    "top": 81.76,
    "width": 51.44,
    "height": 5.88
  },
  "contatoInfo": {
    "left": 34.81,
    "top": 64.64,
    "width": 56.41,
    "height": 8.56
  },
  "fecharInfo": {
    "left": 84,
    "top": 3,
    "width": 12,
    "height": 9
  },
  "contador": {
    "left": 20,
    "top": 46,
    "width": 60,
    "height": 9
  },
  "confirmarSim": {
    "left": 12.6,
    "top": 47.4,
    "width": 35.7,
    "height": 20.1
  },
  "confirmarNao": {
    "left": 50.8,
    "top": 47.4,
    "width": 35.7,
    "height": 20.1
  },
  "voltarConfirmacao": {
    "left": 22.1,
    "top": 72.8,
    "width": 55.6,
    "height": 8.3
  },
  "abrirMapa": {
    "left": 18.3,
    "top": 61.5,
    "width": 62.8,
    "height": 10.1
  },
  "voltarLocalizacao": {
    "left": 20.9,
    "top": 76.5,
    "width": 58.3,
    "height": 7.6
  }
},

aparenciaBotoes: {
  "confirm": "invisivel",
  "map": "invisivel",
  "gift": "invisivel",
  "dress": "invisivel",
  "manual": "invisivel",
  "album": "invisivel",
  "info": "invisivel",
  "pix": "invisivel",
  "voltarManual": "invisivel",
  "voltarDress": "invisivel",
  "voltarPresentes": "invisivel",
  "contatoInfo": "invisivel",
  "fecharInfo": "glass",
  "confirmarSim": "invisivel",
  "confirmarNao": "invisivel",
  "voltarConfirmacao": "invisivel",
  "abrirMapa": "invisivel",
  "voltarLocalizacao": "invisivel"
},

  // 11. COMO APARECEM BOTÕES DENTRO DAS ARTES (Voltar/Pix/Contato)
  // Se a arte já tiver "Voltar" desenhado, deixe falso.
  botoesNasArtes: {
    mostrarVoltar: false,
    mostrarPix: false,
    mostrarContatoInfo: false,
    mostrarFecharInfo: false
  },

  // 12. VISUAL INDIVIDUAL DE CADA BOTÃO (NÃO DESATIVA O CLIQUE)
  // "invisivel" = área clicável transparente sobre o botão pintado na arte.
  // "glass" = o navegador desenha o botão com efeito Liquid Glass.
  // "utilitario" = botão simples visível (bom para "Voltar" e "Copiar Pix").
  // Você pode alterar cada valor AQUI ou pelo editor ?editor=1.

aparenciaBotoes: {
  "confirm": "invisivel",
  "map": "invisivel",
  "gift": "invisivel",
  "dress": "invisivel",
  "manual": "invisivel",
  "album": "invisivel",
  "info": "invisivel",
  "pix": "invisivel",
  "voltarManual": "invisivel",
  "voltarDress": "invisivel",
  "voltarPresentes": "invisivel",
  "contatoInfo": "invisivel",
  "fecharInfo": "glass",
  "confirmarSim": "invisivel",
  "confirmarNao": "invisivel",
  "voltarConfirmacao": "invisivel",
  "abrirMapa": "invisivel",
  "voltarLocalizacao": "invisivel"
},
   // 13. TEXTOS
  textos: {
    abrir: "Toque para abrir",
    confirmar: "Confirmar presença",
    localizacao: "Localização",
    manual: "Manual do convidado",
    dresscode: "Dress code",
    presentes: "Presentes",
    album: "Álbum digital",
    info: "Informações",
    voltar: "Voltar",
    pularVideo: "Pular vídeo"
  }
};
