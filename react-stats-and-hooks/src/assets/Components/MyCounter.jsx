import React, { Component } from "react";
import CounterDisplayer from "./CounterDisplayer";
import EvenCounterDisplayer from "./EvenCounterDisplayer";
export default class MyCounter extends Component {
  constructor(props) {
    super(props);
    /// step 1 initialize state
    this.state = {
      clicks: 0,
    };
    //binding the function
    this.allClicksCounter = this.allClicksCounter.bind(this);
  }
  //step 2; function to update state
  allClicksCounter() {
    this.setState((prevState) => ({
      clicks: prevState.clicks + 1,
    }));
  }

  // step 3 Render button and CounterDisplayer
  render() {
    return (
      <div>
        {/* <h1>MyCounter</h1> */}
        <button onClick={this.allClicksCounter} className="my-button">
          Click here
        </button>
        <CounterDisplayer clicks={this.state.clicks} />
        <EvenCounterDisplayer clicks={this.state.clicks} />
      </div>
    );
  }
}
