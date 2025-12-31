import feelingsWheelImage from '../assets/feelings-wheel-new-2.webp'
import './Wheel.css'
import React, { useState, useRef } from 'react';
export interface FeelingsWheelProps {
  rotation: number;
  onRotationChange: (rotation: number) => void;
}

export default function FeelingsWheel( {rotation, onRotationChange}: FeelingsWheelProps) {
  // const [rotation, setRotation] = useState<number>(0); 
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const imgRef = useRef<HTMLImageElement>(null);
  const startAngleRef = useRef<number>(0);

  const getAngle = (e: MouseEvent | React.MouseEvent): number => {
    if (!imgRef.current) return 0;
    
    const rect = imgRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const deltaX = e.clientX - centerX;
    const deltaY = e.clientY - centerY;
    
    return Math.atan2(deltaY, deltaX) * (180 / Math.PI);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    
    const currentAngle = getAngle(e);
    onRotationChange(currentAngle - startAngleRef.current);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLImageElement>) => {
    e.preventDefault();
    setIsDragging(true);
    startAngleRef.current = getAngle(e) - rotation;
  };



  React.useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, rotation]);

  return (
    <div className="wheel-container">
      <div className="wheel-image-wrapper">
        <img
          ref={imgRef}
          // src={feelingsWheelImage}
          src='https://feelingswheel.com/feelings-wheel-new-2.webp'
          alt="Interactive Feelings Wheel"
          className={`wheel-image ${isDragging ? 'dragging' : ''}`}
          style={{ 
            transform: `rotate(${rotation}deg)`
          }}
          onMouseDown={handleMouseDown}
          draggable={false}
        />
      </div>
    </div>
  );
}