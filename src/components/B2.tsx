import React, { Component } from 'react'
type InputColor={
  ouputColor:string
  kiemtra:boolean
}
export default class B2 extends Component<object, InputColor> {
  constructor(props:object){
    super(props)
    this.state={
      ouputColor:"",
      kiemtra:false
    }
  }
  handleSubmit=(e: React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault()
    this.setState({kiemtra:true})
  }
  handleChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
    this.setState({ouputColor: e.target.value})
    this.setState({kiemtra:false})
  }
  render() {
    return (
      <div>
        <h1>Mau:{this.state.kiemtra ? this.state.ouputColor : ""} </h1>
        <form action="" onSubmit={this.handleSubmit}>
            <h2>Form</h2>
            <p>Mau Sac</p>
            <input 
            type="color"
            onChange={this.handleChange}
             />
            <br />
            <button type="submit">Submit</button>
        </form>
      </div>
    )
  }
}
