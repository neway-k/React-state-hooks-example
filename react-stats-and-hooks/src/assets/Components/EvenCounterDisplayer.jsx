import React, { Component } from "react";

export default class EvenCounterDisplayer extends Component {
  render() {
    // if clicks is even, show that number; otherwise show last even
    const evenClicks =
      this.props.clicks % 2 === 0 ? this.props.clicks : this.props.clicks - 1;

    return (
      <div>
        <h1>Even clicks Counter:{evenClicks}</h1>
      </div>
    );
  }
}
