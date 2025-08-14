import { Dataset, Table, DataRow, VisualShape } from '../types';

export const generateStudentDataset = (): Dataset => {
  const students: DataRow[] = [
    { id: '1', name: 'Alice Johnson', age: 20, grade: 'A', subject: 'Math' },
    { id: '2', name: 'Bob Smith', age: 19, grade: 'B', subject: 'Science' },
    { id: '3', name: 'Carol Davis', age: 21, grade: 'A', subject: 'Math' },
    { id: '4', name: 'David Wilson', age: 20, grade: 'C', subject: 'History' },
    { id: '5', name: 'Eve Brown', age: 22, grade: 'B', subject: 'Science' },
    { id: '6', name: 'Frank Miller', age: 19, grade: 'A', subject: 'Math' }
  ];

  const subjects: DataRow[] = [
    { id: '1', name: 'Math', department: 'STEM', credits: 4 },
    { id: '2', name: 'Science', department: 'STEM', credits: 3 },
    { id: '3', name: 'History', department: 'Liberal Arts', credits: 3 }
  ];

  return {
    name: 'students',
    displayName: 'Student Database',
    description: 'A simple database of students and their subjects',
    tables: [
      {
        name: 'students',
        columns: [
          { name: 'id', type: 'string', displayName: 'ID' },
          { name: 'name', type: 'string', displayName: 'Name' },
          { name: 'age', type: 'number', displayName: 'Age' },
          { name: 'grade', type: 'string', displayName: 'Grade' },
          { name: 'subject', type: 'string', displayName: 'Subject' }
        ],
        data: students,
        color: '#3B82F6'
      },
      {
        name: 'subjects',
        columns: [
          { name: 'id', type: 'string', displayName: 'ID' },
          { name: 'name', type: 'string', displayName: 'Name' },
          { name: 'department', type: 'string', displayName: 'Department' },
          { name: 'credits', type: 'number', displayName: 'Credits' }
        ],
        data: subjects,
        color: '#F59E0B'
      }
    ]
  };
};

export const generateSalesDataset = (): Dataset => {
  const products: DataRow[] = [
    { id: '1', name: 'Laptop', category: 'Electronics', price: 999 },
    { id: '2', name: 'Phone', category: 'Electronics', price: 599 },
    { id: '3', name: 'Chair', category: 'Furniture', price: 199 },
    { id: '4', name: 'Desk', category: 'Furniture', price: 399 },
    { id: '5', name: 'Book', category: 'Education', price: 29 }
  ];

  const sales: DataRow[] = [
    { id: '1', product_id: '1', region: 'North', quantity: 5, total: 4995 },
    { id: '2', product_id: '2', region: 'South', quantity: 8, total: 4792 },
    { id: '3', product_id: '3', region: 'East', quantity: 12, total: 2388 },
    { id: '4', product_id: '1', region: 'West', quantity: 3, total: 2997 },
    { id: '5', product_id: '4', region: 'North', quantity: 7, total: 2793 }
  ];

  return {
    name: 'sales',
    displayName: 'Sales Database',
    description: 'Product sales across different regions',
    tables: [
      {
        name: 'products',
        columns: [
          { name: 'id', type: 'string', displayName: 'ID' },
          { name: 'name', type: 'string', displayName: 'Name' },
          { name: 'category', type: 'string', displayName: 'Category' },
          { name: 'price', type: 'number', displayName: 'Price' }
        ],
        data: products,
        color: '#10B981'
      },
      {
        name: 'sales',
        columns: [
          { name: 'id', type: 'string', displayName: 'ID' },
          { name: 'product_id', type: 'string', displayName: 'Product ID' },
          { name: 'region', type: 'string', displayName: 'Region' },
          { name: 'quantity', type: 'number', displayName: 'Quantity' },
          { name: 'total', type: 'number', displayName: 'Total' }
        ],
        data: sales,
        color: '#8B5CF6'
      }
    ]
  };
};

export const dataRowToVisualShape = (
  row: DataRow, 
  table: Table, 
  index: number, 
  containerWidth: number = 800
): VisualShape => {
  const colors = ['#3B82F6', '#F59E0B', '#10B981', '#8B5CF6', '#EF4444', '#6366F1'];
  const shapes = ['circle', 'rectangle', 'triangle', 'star'] as const;
  
  const color = table.color || colors[index % colors.length];
  const shape = shapes[index % shapes.length];
  
  const x = (index % 8) * 80 + 40;
  const y = Math.floor(index / 8) * 80 + 40;
  
  return {
    id: `${table.name}-${row.id}`,
    x,
    y,
    color,
    size: 1,
    shape,
    data: row,
    table: table.name,
    opacity: 1,
    selected: false
  };
};

export const getAllDatasets = (): Dataset[] => {
  return [
    generateStudentDataset(),
    generateSalesDataset()
  ];
};