import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShapeContainer } from './ShapeContainer';
import { VisualShape, Dataset } from '../types';
import { getAllDatasets, dataRowToVisualShape } from '../utils/dataGenerator';
import { parseAndExecuteSQL } from '../utils/sqlParser';
import { Eye, Table as TableIcon, BarChart3 } from 'lucide-react';

interface VisualizationPanelProps {
  query: string;
  dataset: string;
}

type ViewMode = 'shapes' | 'table' | 'chart';

export const VisualizationPanel: React.FC<VisualizationPanelProps> = ({
  query,
  dataset: datasetName
}) => {
  const [shapes, setShapes] = useState<VisualShape[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('shapes');
  const [dataset, setDataset] = useState<Dataset | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const datasets = getAllDatasets();
    const selectedDataset = datasets.find(d => d.name === datasetName);
    setDataset(selectedDataset || null);
  }, [datasetName]);

  useEffect(() => {
    if (!dataset || !query.trim()) {
      setShapes([]);
      setError(null);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const result = parseAndExecuteSQL(query, dataset);
      
      if (result.error) {
        setError(result.error);
        setShapes([]);
      } else {
        const newShapes = result.data.map((row, index) => 
          dataRowToVisualShape(row, dataset.tables[0], index)
        );
        setShapes(newShapes);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error occurred');
      setShapes([]);
    } finally {
      setIsLoading(false);
    }
  }, [query, dataset]);

  const handleShapeClick = (shape: VisualShape) => {
    setShapes(prevShapes =>
      prevShapes.map(s =>
        s.id === shape.id ? { ...s, selected: !s.selected } : s
      )
    );
  };

  const renderTableView = () => {
    if (!shapes.length) return null;

    const columns = Object.keys(shapes[0].data);

    return (
      <div className="table-view">
        <table className="data-table">
          <thead>
            <tr>
              {columns.map(col => (
                <th key={col}>{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {shapes.map(shape => (
              <tr 
                key={shape.id}
                className={shape.selected ? 'selected' : ''}
                onClick={() => handleShapeClick(shape)}
              >
                {columns.map(col => (
                  <td key={col}>{String(shape.data[col])}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  const renderShapesView = () => {
    return (
      <div className="shapes-view">
        {dataset && (
          <div className="dataset-info">
            <h4>{dataset.displayName}</h4>
            <p>{dataset.description}</p>
          </div>
        )}
        
        <ShapeContainer
          shapes={shapes}
          onShapeClick={handleShapeClick}
          draggable={false}
          title="Query Results"
        />
        
        {shapes.length === 0 && !error && !isLoading && (
          <div className="empty-state">
            <p>No results to display. Try running a query!</p>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="visualization-panel">
      <div className="panel-header">
        <div className="panel-title">
          <h3>Visualization</h3>
          <span className="result-count">
            {shapes.length} row{shapes.length !== 1 ? 's' : ''}
          </span>
        </div>
        
        <div className="view-modes">
          <button
            className={`btn btn-sm ${viewMode === 'shapes' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setViewMode('shapes')}
            title="Shapes View"
          >
            <Eye size={16} />
          </button>
          <button
            className={`btn btn-sm ${viewMode === 'table' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setViewMode('table')}
            title="Table View"
          >
            <TableIcon size={16} />
          </button>
          <button
            className={`btn btn-sm ${viewMode === 'chart' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setViewMode('chart')}
            title="Chart View"
          >
            <BarChart3 size={16} />
          </button>
        </div>
      </div>

      <div className="panel-content">
        {isLoading && (
          <div className="loading-state">
            <motion.div 
              className="loading-spinner"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            />
            <p>Executing query...</p>
          </div>
        )}

        {error && (
          <div className="error-state">
            <div className="error-message">
              <strong>Error:</strong> {error}
            </div>
          </div>
        )}

        {!isLoading && !error && (
          <motion.div
            key={viewMode}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {viewMode === 'shapes' && renderShapesView()}
            {viewMode === 'table' && renderTableView()}
            {viewMode === 'chart' && (
              <div className="chart-view">
                <p>Chart visualization coming soon!</p>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
};