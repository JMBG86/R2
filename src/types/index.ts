export interface User {
  id: number;
  username: string;
  email: string;
  password_hash: string;
  role: string;
  rent_a_car_id?: number;
  created_at?: Date;
  is_active?: boolean;
  rent_a_car?: RentACar;
  vehicle_updates?: VehicleUpdate[];
}

export interface RentACar {
  id: number;
  nome: string;
  contacto_email?: string;
  contacto_telefone?: string;
  endereco?: string;
  cidade?: string;
  codigo_postal?: string;
  pais?: string;
  nif?: string;
  website?: string;
  logo_url?: string;
  descricao?: string;
  is_active?: boolean;
  created_at?: Date;
  updated_at?: Date;
  users?: User[];
  store_locations?: StoreLocation[];
}

export interface StoreLocation {
  id: number;
  nome: string;
  rent_a_car_id: number;
  endereco?: string;
  cidade?: string;
  codigo_postal?: string;
  pais?: string;
  contacto_telefone?: string;
  contacto_email?: string;
  horario_funcionamento?: string;
  is_active?: boolean;
  created_at?: Date;
  updated_at?: Date;
  rent_a_car: RentACar;
}

export interface Vehicle {
  id: number;
  matricula: string;
  marca: string;
  modelo?: string;
  vin?: string;
  valor?: number;
  nuipc?: boolean;
  nuipc_numero?: string;
  gps_ativo?: boolean;
  status: VehicleStatus;
  data_submissao?: Date;
  data_recuperacao?: Date;
  data_desaparecimento?: Date;
  loja_aluguer?: string;
  observacoes?: string;
  cliente_nome?: string;
  cliente_contacto?: string;
  cliente_morada?: string;
  cliente_email?: string;
  cliente_observacoes?: string;
  created_at?: Date;
  updated_at?: Date;
  vehicle_updates?: VehicleUpdate[];
}

export interface VehicleUpdate {
  id: number;
  vehicle_id: number;
  data_atualizacao?: Date;
  descricao: string;
  tipo: UpdateType;
  localizacao?: string;
  created_by?: number;
  vehicle: Vehicle;
  user?: User;
}

export interface ProcessingQueue {
  id: number;
  vehicle_id: number;
  action_type: string;
  status: string;
  created_at?: Date;
  processed_at?: Date;
  error_message?: string;
}

export enum VehicleStatus {
  EM_TRATAMENTO = 'em_tratamento',
  RECUPERADO = 'recuperado',
  PERDIDO = 'perdido',
  EM_INVESTIGACAO = 'em_investigacao',
  PROCESSO_LEGAL = 'processo_legal'
}

export enum UpdateType {
  ACAO = 'acao',
  OBSERVACAO = 'observacao',
  LOCALIZACAO = 'localizacao',
  CONTACTO_CLIENTE = 'contacto_cliente',
  ESTADO_LEGAL = 'estado_legal'
}

export enum UserRole {
  ADMIN = 'admin',
  MANAGER = 'manager',
  OPERATOR = 'operator'
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface DashboardStats {
  totalVehicles: number;
  emTratamento: number;
  recuperados: number;
  perdidos: number;
  emInvestigacao: number;
  processoLegal: number;
  totalRentACars?: number;
  totalUsers?: number;
}

export interface VehicleFilters {
  status?: VehicleStatus;
  marca?: string;
  loja_aluguer?: string;
  data_inicio?: Date;
  data_fim?: Date;
  search?: string;
}

