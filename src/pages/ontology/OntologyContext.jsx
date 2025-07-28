// src/context/OntologyContext.jsx
import React, { createContext, useContext, useEffect, useState } from 'react';
import * as RDFLib from 'rdflib';

const OntologyContext = createContext(null);

export const OntologyProvider = ({ children }) => {
  const [store, setStore] = useState(new RDFLib.IndexedFormula());
  const sym = RDFLib.sym;

  useEffect(() => {
    const fetchTTL = async () => {
      const response = await fetch('/vendor-data.ttl'); // must be in /public
      const ttlText = await response.text();

      RDFLib.parse(ttlText, store, 'http://example.org/', 'text/turtle');
    };

    fetchTTL();
  }, []);

  return (
    <OntologyContext.Provider value={{ store, sym }}>
      {children}
    </OntologyContext.Provider>
  );
};

export const useOntology = () => useContext(OntologyContext);
