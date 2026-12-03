export interface Diploma {
  id: string;
  title: string;
  description: string;
  image: string;
  immutable: boolean;
  createdAt: string;
  updatedAt: string;
}
export interface DiplomaResponse {
  status: boolean;
  code: number;
  payload: DiplomaPayload;
}
export interface DiplomaPayload {
  data: Diploma[];
  metadata: metadata;
}

export interface metadata {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}
export interface Params {
  page: number;
  limit: number;
}
export interface DiplomaExamResponse {
  status: boolean;
  code: number;
  payload: DiplomaExamPayload;
}
export interface DiplomaExamPayload {
  diploma: Diploma & {
    exams: Exam[];
  };
}

export interface Exam {
  id: string;
  title: string;
  description: string;
  image: string;
  duration: number;
  createdAt: string;
  questionsCount: number;
}

export type DiplomaState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: DiplomaResponse }
  | { status: 'error'; message: string };

export type DiplomaExamState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: DiplomaExamResponse }
  | { status: 'error'; message: string };
