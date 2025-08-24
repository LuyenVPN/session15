import React, { Component } from 'react';

type State = {
    time: string;
};

export default class B7 extends Component<object, State> {
    private newTime: number | undefined;

    constructor(props: object) {
        super(props);
        this.state = {
            time: this.getTime(),
        };
    }

    componentDidMount() {
        this.newTime = window.setInterval(() => {
            this.setState({ time: this.getTime() });
        }, 1000);
    }

    componentWillUnmount() {
        clearInterval(this.newTime);
    }

    getTime = (): string => {
        const now = new Date();
        const h = now.getHours().toString().padStart(2, '0');
        const m = now.getMinutes().toString().padStart(2, '0');
        const s = now.getSeconds().toString().padStart(2, '0');
        return `${h} : ${m} : ${s}`;
    };

    render() {
        return (
            <div>
                Thoi gian hien tai: {this.state.time}
            </div>
        );
    }
}