import React, { Component } from 'react'
type Range={
    ouputRange:string
    check:boolean
}
export default class B4 extends Component<object,Range> {
constructor(props:object){
    super(props)
    this.state={
        ouputRange:"",
        check:false
    }
}
handleSubmit=(e:React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault()
    this.setState({check: true})
}
handleChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
    this.setState({ouputRange: e.target.value})
    this.setState({check: false})
}
  render() {
    return (
      <div>
        <form action="" onSubmit={this.handleSubmit}>
            <p>Tien do hoan thanh: {this.state.check? this.state.ouputRange:""} %</p>
            <input 
            type="range" 
            onChange={this.handleChange}
            />
            <br />
            <button type="submit">Submit</button>
        </form>
      </div>
    )
  }
}
