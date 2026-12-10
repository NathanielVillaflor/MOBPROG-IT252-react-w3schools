// Checklist: Higher-Order Component, spread operator, useEffect (lifecycle logging)
import { useEffect } from 'react';

const withLogger = (WrappedComponent, name = WrappedComponent.name) => {
  const WithLogger = (props) => {
    useEffect(() => {
      console.log(`[mount] ${name}`);
      return () => console.log(`[unmount] ${name}`);
    }, []);

    // Spread passes every prop through unchanged
    return <WrappedComponent {...props} />;
  };
  WithLogger.displayName = `withLogger(${name})`;
  return WithLogger;
};

export default withLogger;
