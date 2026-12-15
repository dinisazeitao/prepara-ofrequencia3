
export interface CadeiraResumo {
  id: string;
  nome: string;
}

export interface Cadeira {
  id: string;
  nome: string;
  ano: number;
  semestre: number;
  ects: number;
  apresentacao: string;
  objetivos: string[];
}
