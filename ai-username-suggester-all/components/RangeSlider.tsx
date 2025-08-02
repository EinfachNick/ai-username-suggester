
import React, { useState, useEffect, useCallback } from 'react';

interface RangeSliderProps {
  min: number;
  max: number;
  value: { min: number; max: number };
  onChange: (value: { min: number; max: number }) => void;
  disabled: boolean;
}

const RangeSlider: React.FC<RangeSliderProps> = ({ min, max, value, onChange, disabled }) => {
  // `value` is the "committed" state from the parent (always integers).
  // `tempValue` is the "live" state while dragging, which can be a float for smooth movement.
  const [tempValue, setTempValue] = useState(value);
  const [activeThumb, setActiveThumb] = useState<'min' | 'max' | null>(null);

  // Sync internal temp state if the parent's committed value changes.
  useEffect(() => {
    setTempValue(value);
  }, [value]);

  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // We parse as float to allow for fluid movement between integers.
    const newMin = parseFloat(e.target.value);
    // The min value cannot go past the current max value.
    setTempValue({ ...tempValue, min: Math.min(newMin, tempValue.max) });
  };

  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newMax = parseFloat(e.target.value);
    
    // BUG FIX: When thumbs start at the same position (e.g., min=16, max=16), the max thumb is
    // on top and receives the event. If the user drags left (e.g., to 15), they intend to
    // lower the MIN value. This special case handles that intent.
    if (newMax < tempValue.min && value.min === value.max) {
      // Re-interpret the drag as setting the new min value, keeping max the same.
      setTempValue({ min: newMax, max: value.max });
      return;
    }

    // The max value cannot go below the current min value.
    setTempValue({ ...tempValue, max: Math.max(newMax, tempValue.min) });
  };

  // This function is called when the user releases the mouse.
  // It rounds the value to the nearest integer and "commits" it to the parent state.
  const commitValue = useCallback(() => {
    const finalMin = Math.round(tempValue.min);
    const finalMax = Math.round(tempValue.max);

    const newCommittedValue = { min: finalMin, max: finalMax };
    
    // Update our own temp value to snap it to the final integer.
    // The CSS transition will animate this "snap".
    setTempValue(newCommittedValue);
    
    // Only call the parent's onChange if the value has actually changed.
    if (newCommittedValue.min !== value.min || newCommittedValue.max !== value.max) {
      onChange(newCommittedValue);
    }
    setActiveThumb(null); // Reset active thumb state.
  }, [tempValue, onChange, value.min, value.max]);
  
  const minPosPercent = ((tempValue.min - min) / (max - min)) * 100;
  const maxPosPercent = ((tempValue.max - min) / (max - min)) * 100;
  
  // Display the rounded values to the user so they see the final integer value.
  const displayMin = Math.round(tempValue.min);
  const displayMax = Math.round(tempValue.max);

  return (
    <div className="w-full max-w-2xl opacity-0 animate-fade-in-up" style={{ animationDelay: '250ms' }}>
      <div className="flex justify-between items-center mb-2">
          <h3 className="text-md text-medium-text">Character Length</h3>
          <span className="px-3 py-1 text-sm font-mono bg-dark-card border border-dark-border rounded-md text-light-text">
            {displayMin === displayMax ? displayMin : `${displayMin} - ${displayMax}`}
          </span>
      </div>
      <div 
        className="relative h-8 flex items-center"
        onMouseUp={commitValue}
        onTouchEnd={commitValue}
        onMouseLeave={activeThumb ? commitValue : undefined}
      >
        {/* Base Track */}
        <div className="absolute w-full h-1.5 bg-dark-card border border-dark-border rounded-full" />
        
        {/* Highlighted Range Track */}
        <div 
          className="absolute h-1.5 bg-brand-primary rounded-full z-[1] transition-all duration-150 ease-out"
          style={{ left: `${minPosPercent}%`, width: `${maxPosPercent - minPosPercent}%` }}
        />
        
        {/* Min Range Input */}
        <input
          type="range"
          min={min}
          max={max}
          step={0.1} // Use a small step for fluid dragging.
          value={tempValue.min}
          onMouseDown={() => setActiveThumb('min')}
          onTouchStart={() => setActiveThumb('min')}
          onChange={handleMinChange}
          disabled={disabled}
          // The active thumb gets a higher z-index to ensure it's on top and draggable.
          className={`range-slider absolute w-full h-1.5 ${activeThumb === 'min' ? 'z-[3]' : 'z-[2]'}`}
        />
        
        {/* Max Range Input */}
        <input
          type="range"
          min={min}
          max={max}
          step={0.1}
          value={tempValue.max}
          onMouseDown={() => setActiveThumb('max')}
          onTouchStart={() => setActiveThumb('max')}
          onChange={handleMaxChange}
          disabled={disabled}
          className={`range-slider absolute w-full h-1.5 ${activeThumb === 'max' ? 'z-[3]' : 'z-[2]'}`}
        />
      </div>
    </div>
  );
};

export default RangeSlider;
