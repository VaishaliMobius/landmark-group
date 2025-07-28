// src/App.jsx
import React from 'react';
import { OntologyProvider } from './OntologyContext';
import OntologyViewer from './OntologyViewer';

function Ontology() {
  return (
    <OntologyProvider>
      <div style={{ padding: '40px', fontFamily: 'Arial, sans-serif' }}>
        <OntologyViewer />
      </div>
    </OntologyProvider>
  );
}

export default Ontology;
