import { useState, useEffect } from 'react';

const MusicVisualizer = () => {
  const [heights, setHeights] = useState(Array(12).fill(0));
  
  useEffect(() => {
    const interval = setInterval(() => {
      setHeights(prev => prev.map(() => Math.random() * 60 + 20));
    }, 150);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-end justify-center space-x-1 h-20">
      {heights.map((height, i) => (
        <div
          key={i}
          className="w-2 visualizer-bar rounded-sm transition-all duration-150 ease-out shadow-lg"
          style={{ height: `${height}px` }}
        />
      ))}
    </div>
  );
};

export default MusicVisualizer;
