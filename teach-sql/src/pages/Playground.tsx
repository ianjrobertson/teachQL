import React, { useState } from 'react';
import { SQLEditor } from '../components/SQLEditor';
import { VisualizationPanel } from '../components/VisualizationPanel';
import { DatasetSelector } from '../components/DatasetSelector';

export const Playground: React.FC = () => {
  const [sqlQuery, setSqlQuery] = useState('SELECT * FROM students;');
  const [selectedDataset, setSelectedDataset] = useState('students');

  return (
    <div className="playground">
      <div className="playground-header">
        <h1>SQL Playground</h1>
        <DatasetSelector 
          selectedDataset={selectedDataset}
          onDatasetChange={setSelectedDataset}
        />
      </div>
      
      <div className="playground-content">
        <div className="editor-section">
          <SQLEditor 
            value={sqlQuery}
            onChange={setSqlQuery}
          />
        </div>
        
        <div className="visualization-section">
          <VisualizationPanel 
            query={sqlQuery}
            dataset={selectedDataset}
          />
        </div>
      </div>
    </div>
  );
};