// STEP 1: Import React and Component from 'react'
//         Component is the base class we extend — same as in JS
import React, { Component } from 'react';

// STEP 2: Define an interface for the component's PROPS.
//         This Counter has no props from outside, so we leave it empty.
//         We still define it explicitly — this is a TypeScript best practice
//         because Component<Props, State> requires both type arguments.
interface CounterProps {}

// STEP 3: Define an interface for the component's STATE.
//         This replaces the plain JS `state = { count: 0 }` with a
//         typed contract. TypeScript will now prevent assigning a
//         non-number value to `count` anywhere in the component.
interface CounterState {
  count: number; // `count` must always be a number
}

// STEP 4: Declare the class and pass the two interfaces as generic type arguments.
//         Component<CounterProps, CounterState> tells TypeScript:
//           - what props this component accepts (none in this case)
//           - what the shape of `this.state` looks like
class Counter extends Component<CounterProps, CounterState> {

  // STEP 5: Initialize state using a class field.
  //         TypeScript now knows `this.state.count` is a number everywhere.
  state: CounterState = {
    count: 0,
  };

  // STEP 6: Define the increment method as a class arrow function.
  //         - Arrow functions automatically bind `this`, so no constructor needed.
  //         - Return type is `void` (the function doesn't return a value).
  increment = (): void => {
    // setState is typed by the Component base class — TypeScript ensures
    // we only pass valid CounterState-shaped objects here
    this.setState({ count: this.state.count + 1 });
  };

  // STEP 7: The render() method returns JSX.
  //         TypeScript infers the return type as JSX.Element automatically.
  render() {
    return (
      <div>
        {/* STEP 8: Access state — TypeScript guarantees `this.state.count` is a number */}
        <p>Count: {this.state.count}</p>

        {/* STEP 9: Attach the typed increment handler to the button's onClick event */}
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

// STEP 10: Export the component as default
export default Counter;
