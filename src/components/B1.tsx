import React, { Component } from 'react'
type Email={
    email:string
}
export default class B1 extends Component<object,Email> {
constructor(props:object){
    super(props)
    this.state={
        email:"",
      
    }
}
handleSubmit=(e:React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault()
    console.log(this.state.email)
    
}
handleChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
    this.setState({email: e.target.value})
}
  render() {
    return (
      <div>
        <form action="" onSubmit={this.handleSubmit}>
            <h1>Form</h1>
            <p>Email:</p>
            <input 
            type="text" 
            onChange={this.handleChange}
            />
            <br />
            <button type="submit">Submit</button>
        </form>
      </div>
    )
  }
}
