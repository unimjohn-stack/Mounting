import { Component } from 'react'
import { useState } from 'react'

class App extends Component {
  state = {
    person: {
      fullname: "Anthony Stark",
      bio: "I am Iron Man",
      imgSrc: "https://images.unsplash.com/photo-1635863138275-d9b33299680b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aXJvbiUyMG1hbnxlbnwwfHwwfHx8MA%3D%3D",
      profession:"Avenger"  
    },
    shows: false,
    time: 0,
  };
  
  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState((prevState) => ({
        time: prevState.time + 1,
      }))
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  toggleShow = () => {
    this.setState((prevState) => ({
      shows: !prevState.shows,
    }));
  };

  render() {
    const { person, shows, time } = this.state;
  


  return (
    <>
      <div style={{ textAlign: 'center', marginTop: '40px'}}>
        <button onClick={this.toggleShow}>
          {shows ? "Hide Profile" : "Show Profile"}
        </button>
        <h3>
          Mounted Since: {time}s
        </h3>
        {shows && (
          <div style={{marginTop: "20px"}}>
            <img src={person.imgSrc} alt={person.fullname} width="150" />
            <h2>{person.fullname}</h2>
            <p>{person.bio}</p>
            <h4>{person.profession}</h4>
          </div>         
        )}
      </div>
    </>
    );
  }
}

export default App
