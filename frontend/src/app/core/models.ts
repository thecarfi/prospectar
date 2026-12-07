export interface Usuario {
  id: number;
  nome: string;
  email: string;
  papel: string;
  ativo: boolean;
  permissoes?: string[];
  criado_em?: string;
  atualizado_em?: string;
}

export interface Papel {
  id: number;
  nome: string;
  descricao?: string;
  permissoes: string[];
  usuarios_count?: number;
  criado_em?: string;
}

export interface UsuarioFiltros {
  nome?: string;
  email?: string;
  papel?: string;
  ativo?: boolean;
}

export interface Permissao {
  id: number;
  modulo: string;
  acao: string;
  permissao: string;
}

export interface LoginResponse {
  token: string;
  usuario: Usuario;
}

export interface Paginacao<T> {
  dados: T[];
  total: number;
  pagina: number;
  limite: number;
}

export interface Segmento {
  id: number;
  nome: string;
  descricao?: string;
}

export interface Cnae {
  secao: string;
  descricao_secao: string;
  divisao: string;
  descricao_divisao: string;
  grupo: string;
  descricao_grupo: string;
  classe: string;
  descricao_classe: string;
  subclasse: string;
  descricao_subclasse: string;
}

export interface ClienteCnae extends Cnae {
  principal: boolean;
}

export interface StatusCliente {
  id: number;
  nome: string;
  descricao?: string;
  cor: string;
}

export interface Estado {
  id: number;
  sigla: string;
  nome: string;
}

export interface Municipio {
  id: number;
  estado_id: number;
  uf: string;
  nome: string;
}

export interface Cliente {
  id: number;
  nome: string;
  cpf_cnpj?: string;
  segmentos?: Segmento[];
  segmentos_nomes?: string;
  municipio_id?: number;
  municipio_nome?: string;
  municipio_uf?: string;
  status_id?: number;
  status_nome?: string;
  status_descricao?: string;
  status_cor?: string;
  observacoes?: string;
  json_coletado?: Record<string, unknown> | null;
  criado_por?: number;
  criado_em?: string;
  atualizado_em?: string;
}

export interface ClienteDetalhe extends Cliente {
  contatos: Contato[];
  enderecos: Endereco[];
  endereco_principal?: Endereco | null;
  interacoes: Interacao[];
  cnaes?: ClienteCnae[];
}
export interface ClienteFiltros {
  busca?: string;
  cidade?: string;
  estado?: string;
  segmento_id?: number;
  status_id?: number;
  pagina?: number;
  limite?: number;
  ordenar_por?: 'nome' | 'criado_em' | 'cidade';
  direcao?: 'asc' | 'desc';
}

export interface EstatisticasCliente {
  total: number;
  por_status: {
    status_id: number;
    status_nome: string;
    status_cor: string;
    total: number;
  }[];
}

export interface Contato {
  id?: number;
  cliente_id?: number;
  nome: string;
  email?: string;
  telefone?: string;
  cargo?: string;
}

export interface Endereco {
  id: number;
  cliente_id?: number;
  logradouro: string;
  numero?: string;
  complemento?: string;
  bairro?: string;
  municipio_id?: number;
  municipio_nome?: string;
  municipio_uf?: string;
  cep?: string;
  principal: boolean;
}

export interface Interacao {
  id: number;
  cliente_id?: number;
  cliente_nome?: string;
  tipo: 'ligacao' | 'visita' | 'anotacao' | 'mensagem';
  assunto: string;
  descricao?: string;
  ocorreu_em: string;
  criado_por?: number;
  criado_por_nome?: string;
  criado_em?: string;
  programacao_id?: number;
  programacao_titulo?: string;
}

export interface InteracaoFiltros {
  cliente_nome?: string;
  criado_por?: number;
  tipo?: string;
  data_inicio?: string;
  data_fim?: string;
  programacao_id?: number;
  pagina?: number;
  limite?: number;
}

export interface InteracoesFiltrosMeta {
  usuarios: { id: number; nome: string }[];
  tipos: string[];
}

export type ProgramacaoStatus = 'pendente' | 'em_andamento' | 'concluida' | 'cancelada';

export interface ProgramacaoCliente {
  id: number;
  cliente_id: number;
  cliente_nome?: string;
  tem_interacao: boolean;
  interacao_id?: number;
  interacao?: Interacao;
}

export interface Programacao {
  id: number;
  titulo: string;
  data_inicio: string;
  data_fim: string;
  municipio_id?: number;
  municipio_nome?: string;
  municipio_uf?: string;
  regiao?: string;
  status: ProgramacaoStatus;
  descricao?: string;
  criado_por?: number;
  criado_por_nome?: string;
  criado_em?: string;
  atualizado_em?: string;
  clientes?: ProgramacaoCliente[];
  clientes_count?: number;
  clientes_com_interacao?: number;
}

export interface ProgramacaoFiltros {
  titulo?: string;
  status?: string;
  data_inicio?: string;
  data_fim?: string;
  pagina?: number;
  limite?: number;
}

export interface ConcluirProgramacaoResultado {
  ok: boolean;
  mensagem?: string;
  clientes_sem_interacao?: { cliente_id: number; cliente_nome: string }[];
}

export interface DocumentoEmitido {
  filial_destino?: string;
  cidade_destinatario?: string;
  documento?: string;
  emissao_ultimo_manifesto?: string;
  eh_vaptlog?: string;
  data_entrega?: string;
  eh_data_entrega_editada?: string;
  vaptlog_entrega?: string;
  observacao?: string;
}

export interface MonitoraRondoniaFiltros {
  filial_destino?: string;
  cidade_destinatario?: string;
  documento?: string;
  data_manifesto_inicio?: string;
  data_manifesto_fim?: string;
  eh_vaptlog?: string;
}

export interface MonitoraRondoniaFiltrosMeta {
  filiais: string[];
  cidades: string[];
}

export interface SalvarDataEntregaPayload {
  data_entrega: string;
  eh_data_entrega_editada: string;
}

export interface SalvarObservacaoPayload {
  observacao: string;
}

export interface ClienteCarteirizacao {
  nome_pagador?: string;
  cnpj_pagador?: string;
  qtde_cte?: number;
  qtde_meses_faturamento?: number;
  maior_data_emissao?: string;
  carteira_responsavel?: string;
}

export interface CarteirizacaoFiltros {
  nome_pagador?: string;
  cnpj_pagador?: string;
  carteira_responsavel?: string;
}

export interface CarteirizacaoFiltrosMeta {
  carteiras: string[];
}

export interface RotaCotacao {
  id: number;
  nome: string;
  icms: number;
  frete_minimo: number;
}

export interface GeneralidadeCotacao {
  id: number;
  tipo_generalidade: string;
  valor_generalidade: number;
}

export interface CotacaoRotaOverride {
  icms?: number;
  frete_minimo?: number;
}

export interface CotacaoEntrada {
  cliente_texto?: string | null;
  cliente_id?: number | null;
  rota_id: number;
  quantidade_volume?: number;
  largura?: number;
  altura?: number;
  comprimento?: number;
  valor_nf: number;
  peso: number;
  rota?: CotacaoRotaOverride;
  parametros?: Record<string, number>;
}

export interface CotacaoResultado {
  quantidade_volume: number;
  peso_cubado: number;
  peso_cubado_multiplicado: number;
  peso_definido: number;
  frete_peso: number;
  frete_percentual_valor: number;
  frete_minimo_valor: number;
  frete_escolhido: string;
  valor_frete: number;
  icms_valor: number;
  seguro_valor: number;
  gris_valor: number;
  pedagio_valor: number;
  sec_cat_valor: number;
  valor_generalidade: number;
  valor_total: number;
}

export interface CotacaoCalculo extends CotacaoResultado {
  rota: RotaCotacao;
  parametros: Record<string, number>;
}

export interface CotacaoSalva extends CotacaoResultado {
  id: number;
  cliente_texto?: string | null;
  cliente_id?: number | null;
  rota_id?: number | null;
  rota_nome: string;
  icms_rota: number;
  frete_minimo_rota: number;
  largura: number;
  altura: number;
  comprimento: number;
  valor_nf: number;
  peso: number;
  parametros: Record<string, number>;
  cotado_por?: number | null;
  cotado_por_nome?: string | null;
  criado_em?: string;
}

export interface CotacaoHistoricoItem {
  id: number;
  cliente_texto?: string | null;
  cliente_id?: number | null;
  rota_id?: number | null;
  rota_nome: string;
  valor_nf: number;
  peso_definido: number;
  frete_escolhido: string;
  valor_total: number;
  cotado_por?: number | null;
  cotado_por_nome?: string | null;
  criado_em?: string;
}

export interface CotacaoFiltros {
  cliente?: string;
  rota_id?: number;
  pagina?: number;
  limite?: number;
}
