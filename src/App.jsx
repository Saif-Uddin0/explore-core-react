import Counter from './counter' ;
import Batsman from './batsman';
import './App.css'
// import ToDo from './Todo.jsx'
// import Singer from './actor.jsx'
// import Actor from './actor.jsx'

function App() {

  // const actors = ['bappa raj', 'omor sunny', 'salman shah', 'jasim', 'anwar']

  // const singers = [
  //   { id: 1, name: 'Dr. Mahfuz', age: 56 },
  //   { id: 2, name: 'Tahsan', age: 45 },
  //   { id: 3, name: 'Shuvro Deb', age: 57 },
  // ]

//   function handleClick2 () {
//     alert('click again again')
//   }
// const handleClick = () => {
//     alert('click again')
//   }


  return (
    <>

      <h1>React Core Concept</h1>
      <Batsman></Batsman>

      {/* <Counter></Counter> */}



      {/* <button onClick={handleClick}>Click Me</button>
      <button onClick={handleClick2}>CLick Me 2</button> */}
      {/* {
        actors.map(actor => <Actor actor={actor}></Actor>)
      } */}

      {/* {
        singers.map(singer => <Singer key={singer.id} singer={singer}></Singer>)
      } */}
      {/* <ToDo task='learn React'></ToDo>
      <ToDo task='js recap' isDone={false}></ToDo>
      <ToDo task='Shower' isDone={true}></ToDo> */}
      {/* <Developer name='Shabana' tech= 'js'></Developer>
      <Developer name='mozumdr' tech='python'></Developer>
      <Player name='tamim' runs='5000'></Player>
      <Player name='Mushi' runs="5000"></Player>
      <Salami event='Rojar Eid'></Salami> */}




    </>
  )
}

// function Salami({ event }) {
//   return (
//     <div className='student'>
//       <p>Salami for:{event} </p>
//       <p>Amount: </p>
//     </div>

//   )
// }

// // const {name , runs}  = {name:'Tamim' , runs:'5000'}
// function Player({ name, runs }) {
//   return (
//     <div className='student'>
//       <p>Name:{name} </p>
//       <p>Runs:{runs} </p>
//     </div>
//   )
// }

// function Developer(props) {
//   return (
//     <div style={{
//       border: '2px solid green',
//       borderRadius: '20px'
//     }}>
//       <h3>Developer {props.name}</h3>
//       <p>Technology {props.tech}</p>
//     </div>
//   )
// }

// function Person() {
//   const age = 17;
//   return (
//     <p>I am a person {age}</p>
//   )
// }

// function Student() {
//   const personStyle = {
//     textAlign: 'right'
//   }
//   return (
//     <div className='student'>
//       <p>Name: </p>
//       <p>Department: </p>
//     </div>
//   )
// }

export default App
