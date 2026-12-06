import React, { useEffect } from 'react';

const withLogger = (WrappedComponent, componentName) => {
  return (props) => {
    useEffect(() => {
      console.log(`Recruiter viewed: ${componentName}`);
    }, []);

    return <WrappedComponent {...props} />; // Spread Operator
  };
};

export default withLogger;
