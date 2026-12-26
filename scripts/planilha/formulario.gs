/**
 * Recebe os formulários do site e grava na aba "Página1" desta planilha.
 * Instalação: Extensões > Apps Script, colar este arquivo, executar "configurar"
 * e implantar como App da Web. A senha fica nas propriedades do script, nunca aqui.
 */
const ABA = 'Página1';
const COLUNAS = [
  ['Data de Entrada', 'data_entrada'], ['Nome', 'nome'], ['Empresa', 'empresa'],
  ['Whatsapp', 'telefone'], ['Email', 'email'], ['Setor', 'setor'],
  ['Papel', 'papel_comercial'], ['Pessoas', 'pessoas_vendas'], ['Situação', 'desafio'],
  ['UTM Campaign', 'utm_campaign'], ['UTM Medium', 'utm_medium'], ['UTM Source', 'utm_source'],
  ['UTM Content', 'utm_content'], ['UTM Term', 'utm_term'], ['Keyword', 'cluster'],
  ['solicitacao_id', 'solicitacao_id'], ['interesse_confirmado', 'interesse_confirmado'],
  ['data_confirmacao', 'confirmado_em'],
  ['Faturamento', 'faturamento'], ['Funcionários', 'funcionarios'], ['Site', 'site'],
  ['Como conheceu', 'como_conheceu'], ['Formulário', 'formulario'],
  ['Consentimento em', 'consentimento_em'],
  ['Página', 'page_path'], ['Origem', 'referrer'], ['gclid', 'gclid'],
  ['gbraid', 'gbraid'], ['wbraid', 'wbraid'],
];
const COL_ID = 16;
const COL_INTERESSE = 17;
const COL_CONFIRMADO_EM = 18;

/** Execute uma vez. Cria a senha, completa o cabeçalho e manda um email de teste. */
function configurar() {
  const props = PropertiesService.getScriptProperties();
  let senha = props.getProperty('SENHA');
  if (!senha) {
    senha = (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, '');
    props.setProperty('SENHA', senha);
  }
  const aba = abaDeLeads();
  const faltam = COLUNAS.length - aba.getMaxColumns();
  if (faltam > 0) aba.insertColumnsAfter(aba.getMaxColumns(), faltam);
  const faixa = aba.getRange(1, 1, 1, COLUNAS.length);
  const atual = faixa.getValues()[0];
  COLUNAS.forEach(function (coluna, i) {
    if (atual[i] && atual[i] !== coluna[0]) {
      throw new Error('A coluna ' + (i + 1) + ' deveria ser "' + coluna[0] + '", mas é "' + atual[i] + '".');
    }
  });
  faixa.setValues([COLUNAS.map(function (coluna) { return coluna[0]; })]);
  const destino = Session.getEffectiveUser().getEmail();
  MailApp.sendEmail(destino, 'Teste: aviso de lead da Salesorbius', 'Os avisos de lead novo vão chegar neste email.');
  console.log('Avisos vão para: ' + destino);
  console.log('PLANILHA_SENHA = ' + senha);
}

function doPost(e) {
  let dados;
  try {
    dados = JSON.parse(e.postData.contents);
  } catch (erro) {
    return responder({ ok: false, erro: 'dados_invalidos' });
  }
  const senha = PropertiesService.getScriptProperties().getProperty('SENHA');
  if (!dados || !senha || dados.senha !== senha) return responder({ ok: false, erro: 'nao_autorizado' });
  if (typeof dados.solicitacao_id !== 'string' || !dados.solicitacao_id) {
    return responder({ ok: false, erro: 'dados_invalidos' });
  }

  const trava = LockService.getScriptLock();
  let resultado;
  try {
    trava.waitLock(10000);
    resultado = dados.acao === 'confirmar' ? confirmar(dados) : gravar(dados);
    SpreadsheetApp.flush();
  } catch (erro) {
    console.error(erro);
    return responder({ ok: false, erro: 'falha_ao_gravar' });
  } finally {
    trava.releaseLock();
  }

  // O lead já está salvo: uma falha no email não pode virar erro no site.
  if (resultado.assunto) {
    try {
      MailApp.sendEmail(Session.getEffectiveUser().getEmail(), resultado.assunto, resultado.corpo);
    } catch (erro) {
      console.error('Lead salvo, mas o aviso por email falhou: ' + erro);
    }
  }
  return responder(resultado.resposta);
}

function gravar(dados) {
  const aba = abaDeLeads();
  const resposta = { ok: true, solicitacao_id: dados.solicitacao_id };
  if (linhaDoId(aba, dados.solicitacao_id)) return { resposta: resposta };

  // O apóstrofo faz a planilha tratar tudo como texto, nunca como fórmula.
  aba.appendRow(COLUNAS.map(function (coluna) {
    const valor = dados[coluna[1]];
    return valor === undefined || valor === null || valor === '' ? '' : "'" + String(valor).slice(0, 500);
  }));

  const linhas = COLUNAS.filter(function (coluna) {
    return dados[coluna[1]] && ['solicitacao_id', 'interesse_confirmado', 'consentimento_em'].indexOf(coluna[1]) < 0;
  }).map(function (coluna) { return coluna[0] + ': ' + dados[coluna[1]]; });
  const telefone = String(dados.telefone || '').replace(/\D/g, '');
  return {
    resposta: resposta,
    assunto: umaLinha('Lead novo no site: ' + dados.nome + ' (' + dados.empresa + ')'),
    corpo: linhas.join('\n') + '\n\nWhatsApp: https://wa.me/55' + telefone +
      '\nPlanilha: ' + SpreadsheetApp.getActiveSpreadsheet().getUrl(),
  };
}

function confirmar(dados) {
  const aba = abaDeLeads();
  const linha = linhaDoId(aba, dados.solicitacao_id);
  if (!linha) return { resposta: { ok: false, erro: 'nao_encontrado' } };

  const jaConfirmado = aba.getRange(linha, COL_INTERESSE).getValue() === 'sim';
  const resposta = { ok: true, solicitacao_id: dados.solicitacao_id, ja_confirmado: jaConfirmado };
  if (jaConfirmado) return { resposta: resposta };

  aba.getRange(linha, COL_INTERESSE).setValue('sim');
  aba.getRange(linha, COL_CONFIRMADO_EM).setValue("'" + String(dados.confirmado_em || ''));
  const lead = aba.getRange(linha, 1, 1, 4).getValues()[0];
  return {
    resposta: resposta,
    assunto: umaLinha('Interesse confirmado: ' + lead[1] + ' (' + lead[2] + ')'),
    corpo: lead[1] + ', da ' + lead[2] + ', confirmou o interesse no diagnóstico.\n\nWhatsApp: https://wa.me/55' +
      String(lead[3]).replace(/\D/g, ''),
  };
}

function abaDeLeads() {
  const aba = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(ABA);
  if (!aba) throw new Error('Aba "' + ABA + '" não encontrada.');
  return aba;
}

function linhaDoId(aba, id) {
  const ultima = aba.getLastRow();
  if (ultima < 2) return 0;
  const ids = aba.getRange(2, COL_ID, ultima - 1, 1).getValues();
  for (let i = 0; i < ids.length; i++) if (ids[i][0] === id) return i + 2;
  return 0;
}

function umaLinha(texto) {
  return texto.replace(/\s+/g, ' ').slice(0, 200);
}

function responder(objeto) {
  return ContentService.createTextOutput(JSON.stringify(objeto)).setMimeType(ContentService.MimeType.JSON);
}
