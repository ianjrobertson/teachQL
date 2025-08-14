import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { VisualShape } from './VisualShape';
import { VisualShape as VisualShapeType } from '../types';

interface ShapeContainerProps {
  shapes: VisualShapeType[];
  onShapeClick?: (shape: VisualShapeType) => void;
  draggable?: boolean;
  title?: string;
  className?: string;
}

export const ShapeContainer: React.FC<ShapeContainerProps> = ({
  shapes,
  onShapeClick,
  draggable = false,
  title,
  className = ''
}) => {
  return (
    <div className={`shape-container-wrapper ${className}`}>
      {title && <h3 className="container-title">{title}</h3>}
      <motion.div 
        className="shape-container"
        layout
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <AnimatePresence mode="popLayout">
          {shapes.map((shape) => (
            <VisualShape
              key={shape.id}
              shape={shape}
              onClick={onShapeClick}
              draggable={draggable}
            />
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};