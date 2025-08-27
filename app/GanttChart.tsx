// components/GanttChart.tsx
import React, { useEffect, useRef } from 'react';
import Gantt from 'dhtmlx-gantt';
import 'dhtmlx-gantt/codebase/dhtmlxgantt.css'; // Importer les styles de dhtmlx-gantt

// Définir les tâches avec durées et dépendances
const tasks = [
  { id: 1, text: 'A', start_date: '2025-03-01', duration: 2 },
  { id: 2, text: 'B', start_date: '2025-03-03', duration: 2, parent: 1 },
  { id: 3, text: 'C', start_date: '2025-03-03', duration: 6, parent: 1 },
  { id: 4, text: 'D', start_date: '2025-03-01', duration: 1, parent: 1 },
  { id: 5, text: 'E', start_date: '2025-03-03', duration: 2, parent: 2 },
  { id: 6, text: 'F', start_date: '2025-03-09', duration: 8, parent: 3 },
  { id: 7, text: 'G', start_date: '2025-03-07', duration: 3, parent: 4 },
  { id: 8, text: 'H', start_date: '2025-03-10', duration: 10, parent: 7 },
  { id: 9, text: 'I', start_date: '2025-03-10', duration: 7, parent: 7 },
  { id: 10, text: 'J', start_date: '2025-03-18', duration: 11, parent: 6 },
  { id: 11, text: 'K', start_date: '2025-03-29', duration: 3, parent: 8 },
  { id: 12, text: 'L', start_date: '2025-04-01', duration: 8, parent: 10 },
  { id: 13, text: 'M', start_date: '2025-04-12', duration: 10, parent: 12 }
];

// Définir les dépendances entre les tâches
const dependencies = [
  { id: 1, source: 1, target: 2 },
  { id: 2, source: 1, target: 3 },
  { id: 3, source: 1, target: 4 },
  { id: 4, source: 2, target: 5 },
  { id: 5, source: 3, target: 6 },
  { id: 6, source: 4, target: 7 },
  { id: 7, source: 7, target: 8 },
  { id: 8, source: 7, target: 9 },
  { id: 9, source: 6, target: 10 },
  { id: 10, source: 8, target: 11 },
  { id: 11, source: 10, target: 12 },
  { id: 12, source: 12, target: 13 }
];

const GanttChartComponent: React.FC = () => {
  const ganttContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (ganttContainerRef.current) {
      Gantt.init(ganttContainerRef.current);
      Gantt.parse({ data: tasks, links: dependencies });
    }

    return () => {
      if (ganttContainerRef.current) {
        Gantt.clearAll();
      }
    };
  }, []);

  return <div ref={ganttContainerRef} style={{ width: '100%', height: '600px' }} />;
};

export default GanttChartComponent;
