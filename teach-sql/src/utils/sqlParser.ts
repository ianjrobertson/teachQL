import { Dataset, DataRow, SQLQuery } from '../types';

interface QueryResult {
  data: DataRow[];
  error?: string;
}

export const parseAndExecuteSQL = (query: string, dataset: Dataset): QueryResult => {
  try {
    const normalizedQuery = query.trim().toLowerCase();
    
    if (!normalizedQuery) {
      return { data: [], error: 'Query is empty' };
    }

    if (normalizedQuery.startsWith('select')) {
      return executeSelectQuery(query, dataset);
    }

    return { data: [], error: 'Only SELECT queries are currently supported' };
  } catch (error) {
    return { data: [], error: error instanceof Error ? error.message : 'Unknown error' };
  }
};

const executeSelectQuery = (query: string, dataset: Dataset): QueryResult => {
  const normalizedQuery = query.toLowerCase().replace(/\s+/g, ' ').trim();
  
  try {
    const fromMatch = normalizedQuery.match(/from\s+(\w+)/);
    if (!fromMatch) {
      return { data: [], error: 'FROM clause is required' };
    }

    const tableName = fromMatch[1];
    const table = dataset.tables.find(t => t.name.toLowerCase() === tableName);
    
    if (!table) {
      return { data: [], error: `Table '${tableName}' not found` };
    }

    let filteredData = [...table.data];

    const whereMatch = normalizedQuery.match(/where\s+(.+?)(?:\s+order\s+by|\s+group\s+by|\s+limit|$)/);
    if (whereMatch) {
      const whereClause = whereMatch[1].trim();
      filteredData = applyWhereClause(filteredData, whereClause);
    }

    const selectMatch = normalizedQuery.match(/select\s+(.+?)\s+from/);
    if (selectMatch) {
      const selectClause = selectMatch[1].trim();
      if (selectClause !== '*') {
        const columns = selectClause.split(',').map(col => col.trim());
        filteredData = applySelectColumns(filteredData, columns);
      }
    }

    const limitMatch = normalizedQuery.match(/limit\s+(\d+)/);
    if (limitMatch) {
      const limit = parseInt(limitMatch[1]);
      filteredData = filteredData.slice(0, limit);
    }

    return { data: filteredData };
  } catch (error) {
    return { data: [], error: error instanceof Error ? error.message : 'Query execution failed' };
  }
};

const applyWhereClause = (data: DataRow[], whereClause: string): DataRow[] => {
  const conditions = parseWhereConditions(whereClause);
  
  return data.filter(row => {
    return conditions.every(condition => {
      const { column, operator, value } = condition;
      const rowValue = row[column];
      
      switch (operator) {
        case '=':
          return String(rowValue).toLowerCase() === String(value).toLowerCase();
        case '!=':
        case '<>':
          return String(rowValue).toLowerCase() !== String(value).toLowerCase();
        case '>':
          return Number(rowValue) > Number(value);
        case '<':
          return Number(rowValue) < Number(value);
        case '>=':
          return Number(rowValue) >= Number(value);
        case '<=':
          return Number(rowValue) <= Number(value);
        case 'like':
          const pattern = String(value).replace(/%/g, '.*').replace(/_/g, '.');
          const regex = new RegExp(`^${pattern}$`, 'i');
          return regex.test(String(rowValue));
        default:
          return true;
      }
    });
  });
};

const parseWhereConditions = (whereClause: string) => {
  const conditions: Array<{ column: string; operator: string; value: string }> = [];
  
  const parts = whereClause.split(/\s+and\s+/i);
  
  parts.forEach(part => {
    const trimmed = part.trim();
    
    const operators = ['>=', '<=', '!=', '<>', '=', '>', '<', 'like'];
    let matchedOperator = '';
    let operatorIndex = -1;
    
    for (const op of operators) {
      const index = trimmed.toLowerCase().indexOf(op);
      if (index !== -1) {
        matchedOperator = op;
        operatorIndex = index;
        break;
      }
    }
    
    if (operatorIndex !== -1) {
      const column = trimmed.substring(0, operatorIndex).trim();
      const value = trimmed.substring(operatorIndex + matchedOperator.length).trim()
        .replace(/^['"]|['"]$/g, '');
      
      conditions.push({ column, operator: matchedOperator, value });
    }
  });
  
  return conditions;
};

const applySelectColumns = (data: DataRow[], columns: string[]): DataRow[] => {
  return data.map(row => {
    const newRow: DataRow = { id: row.id };
    
    columns.forEach(col => {
      const cleanCol = col.trim();
      if (row.hasOwnProperty(cleanCol)) {
        newRow[cleanCol] = row[cleanCol];
      }
    });
    
    return newRow;
  });
};