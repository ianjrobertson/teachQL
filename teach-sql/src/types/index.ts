export interface DataRow {
  id: string;
  [key: string]: any;
}

export interface Dataset {
  name: string;
  displayName: string;
  description: string;
  tables: Table[];
}

export interface Table {
  name: string;
  columns: Column[];
  data: DataRow[];
  color: string;
}

export interface Column {
  name: string;
  type: 'string' | 'number' | 'boolean' | 'date';
  displayName: string;
}

export interface VisualShape {
  id: string;
  x: number;
  y: number;
  color: string;
  size: number;
  shape: 'circle' | 'rectangle' | 'triangle' | 'star';
  data: DataRow;
  table: string;
  opacity: number;
  selected: boolean;
}

export interface SQLQuery {
  type: 'SELECT' | 'INSERT' | 'UPDATE' | 'DELETE';
  tables: string[];
  columns: string[];
  conditions: WhereCondition[];
  joins: JoinClause[];
  groupBy: string[];
  orderBy: OrderByClause[];
  limit?: number;
}

export interface WhereCondition {
  column: string;
  operator: '=' | '!=' | '>' | '<' | '>=' | '<=' | 'LIKE' | 'IN';
  value: any;
}

export interface JoinClause {
  type: 'INNER' | 'LEFT' | 'RIGHT' | 'FULL OUTER';
  table: string;
  on: {
    left: string;
    right: string;
  };
}

export interface OrderByClause {
  column: string;
  direction: 'ASC' | 'DESC';
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  category: string;
  order: number;
  completed: boolean;
  locked: boolean;
  content: LessonContent;
}

export interface LessonContent {
  introduction: string;
  examples: LessonExample[];
  exercises: Exercise[];
}

export interface LessonExample {
  title: string;
  description: string;
  query: string;
  expectedResult: DataRow[];
  visualization: VisualizationConfig;
}

export interface Exercise {
  id: string;
  question: string;
  expectedQuery?: string;
  expectedResult: DataRow[];
  hints: string[];
}

export interface VisualizationConfig {
  type: 'table' | 'shapes' | 'venn' | 'chart';
  animation: boolean;
  showSteps: boolean;
}