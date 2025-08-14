import React from 'react';
import { ChevronDown } from 'lucide-react';
import { getAllDatasets } from '../utils/dataGenerator';

interface DatasetSelectorProps {
  selectedDataset: string;
  onDatasetChange: (dataset: string) => void;
}

export const DatasetSelector: React.FC<DatasetSelectorProps> = ({
  selectedDataset,
  onDatasetChange
}) => {
  const datasets = getAllDatasets();

  return (
    <div className="dataset-selector">
      <label htmlFor="dataset-select">Dataset:</label>
      <div className="select-wrapper">
        <select
          id="dataset-select"
          value={selectedDataset}
          onChange={(e) => onDatasetChange(e.target.value)}
          className="dataset-select"
        >
          {datasets.map(dataset => (
            <option key={dataset.name} value={dataset.name}>
              {dataset.displayName}
            </option>
          ))}
        </select>
        <ChevronDown className="select-icon" size={16} />
      </div>
      
      <div className="dataset-info">
        {datasets
          .filter(d => d.name === selectedDataset)
          .map(dataset => (
            <div key={dataset.name} className="dataset-details">
              <p className="dataset-description">{dataset.description}</p>
              <div className="tables-info">
                <strong>Tables:</strong>{' '}
                {dataset.tables.map(table => table.name).join(', ')}
              </div>
            </div>
          ))
        }
      </div>
    </div>
  );
};