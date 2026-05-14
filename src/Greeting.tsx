// STEP 1: Import React (required for JSX in older setups; in React 17+ it's optional
//         but good practice to keep for clarity and compatibility)
import React from 'react';

// STEP 2: Define a TypeScript INTERFACE for the component's props.
//         This replaces the plain JS destructured parameter { name }
//         with a strongly-typed contract. TypeScript will now enforce
//         that any parent component passes `name` as a string.
interface GreetingProps {
  name: string; // `name` must always be provided and must be a string
}

// STEP 3: Declare the component as React.FC<GreetingProps>
//         - React.FC  = "React Functional Component" (a generic type from @types/react)
//         - <GreetingProps> tells TypeScript what shape the props must have
//         - The arrow function now destructures `name` in a type-safe way
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  // STEP 4: Return JSX — no changes needed here.
  //         TypeScript infers the return type as JSX.Element automatically.
  return <div>Hello, {name}!</div>;
};

// STEP 5: Export the component as default so it can be imported elsewhere
export default Greeting;
