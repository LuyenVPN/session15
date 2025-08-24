import React, { Component } from "react";

type State = {
  count: number;
};

export default class B8 extends Component<object, State> {
  private newTime: number | undefined;
  constructor(props: object) {
    super(props);
    this.state = {
      count: 0,
    };
  }

  componentDidMount() {
    this.newTime = setInterval(() => {
      this.setState((e) => {
        if (e.count === 10) {
          return { count: 0 };
        } else {
          return { count: e.count + 1 };
        }
      });
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.newTime);
  }

  render() {
    return <div>So dem hien tai: {this.state.count}</div>;
  }
}
