import { useEffect } from 'react';

export function TestEffect() {
  useEffect(() => {
    // Side effect code here
    console.log('Effect runs');
  });

  return <div>Test Effect</div>;
}