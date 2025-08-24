import React, { Component } from 'react'
type OuputDate={
    timeDate:string
    check: boolean
}
export default class B3 extends Component<object,OuputDate> {
constructor(props: object) {
    super(props)
    this.state={
        timeDate:"",
        check:false
    }
}
handleSubmit=(e:React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault()
    this.setState({check:true})
}
handleChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
    this.setState({timeDate:e.target.value})
    this.setState({check:false})
}
  render() {
    return (
      <div>
        <form action="" onSubmit={this.handleSubmit}>
            <p>Ngay sinh:{this.state.check? this.state.timeDate: ""} </p>
            <input 
            type="date"
            onChange={this.handleChange}/>
            <br />
            <button type="submit">Submit</button>
        </form>
      </div>
    )
  }
}
