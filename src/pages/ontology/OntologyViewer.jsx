// src/components/OntologyViewer.jsx
import React from 'react';
import { useOntology } from './OntologyContext';
import * as RDFLib from 'rdflib';
const OntologyViewer = () => {
  const { store, sym } = useOntology();

  const vendorType = sym('http://example.org/Vendor');
  const vendors = store.statementsMatching(undefined, RDFLib.sym('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), vendorType)
    .map(st => st.subject);

  const getShortName = (uri) => {
    if (uri.includes('#')) return uri.split('#').pop();
    if (uri.includes('/')) return uri.split('/').pop();
    return uri;
  };

  return (
    <div>
      <h2>Ontology Viewer</h2>
      {vendors.map((vendor, idx) => {
        const vendorStatements = store.statementsMatching(vendor, null, null);
        return (
          <div key={idx} style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '12px' }}>
            <h3>{getShortName(vendor.value)}</h3>
            <ul>
              {vendorStatements.map((st, i) => (
                <li key={i}>
                  <strong>{getShortName(st.predicate.value)}:</strong>{' '}
                  {st.object.termType === 'NamedNode'
                    ? getShortName(st.object.value)
                    : st.object.value}
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
};

export default OntologyViewer;
