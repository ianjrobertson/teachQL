import React from 'react';
import { motion } from 'framer-motion';
import { VisualShape as VisualShapeType } from '../types';

interface VisualShapeProps {
  shape: VisualShapeType;
  onClick?: (shape: VisualShapeType) => void;
  draggable?: boolean;
  className?: string;
}

export const VisualShape: React.FC<VisualShapeProps> = ({
  shape,
  onClick,
  draggable = false,
  className = ''
}) => {
  const handleClick = () => {
    if (onClick) {
      onClick(shape);
    }
  };

  const shapeStyle = {
    backgroundColor: shape.color,
    opacity: shape.opacity,
    transform: `scale(${shape.size})`,
  };

  const renderShape = () => {
    const baseProps = {
      className: `visual-shape ${shape.shape} ${shape.selected ? 'selected' : ''} ${className}`,
      style: shapeStyle,
      onClick: handleClick,
      whileHover: draggable ? { scale: shape.size * 1.1 } : {},
      whileTap: draggable ? { scale: shape.size * 0.9 } : {},
      drag: draggable,
      dragConstraints: { left: 0, right: 0, top: 0, bottom: 0 },
      layout: true,
      initial: { opacity: 0, scale: 0 },
      animate: { opacity: shape.opacity, scale: shape.size },
      exit: { opacity: 0, scale: 0 },
      transition: { duration: 0.3 }
    };

    switch (shape.shape) {
      case 'circle':
        return <motion.div {...baseProps} />;
      case 'rectangle':
        return <motion.div {...baseProps} />;
      case 'triangle':
        return (
          <motion.div {...baseProps}>
            <div className="triangle-inner" />
          </motion.div>
        );
      case 'star':
        return (
          <motion.div {...baseProps}>
            <div className="star-inner">★</div>
          </motion.div>
        );
      default:
        return <motion.div {...baseProps} />;
    }
  };

  return (
    <motion.div
      className="shape-container"
      style={{
        position: 'absolute',
        left: shape.x,
        top: shape.y,
      }}
      layout
    >
      {renderShape()}
      {shape.selected && (
        <div className="shape-tooltip">
          {Object.entries(shape.data).map(([key, value]) => (
            <div key={key} className="tooltip-row">
              <strong>{key}:</strong> {String(value)}
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
};