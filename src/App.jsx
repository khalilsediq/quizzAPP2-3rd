import React, { useEffect, useState, useRef } from 'react'
import shuffleArray from 'shuffle-array'

const App = () => {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [result, setResult] = useState(false)

  const input = useRef([])

  useEffect(()=>{
    fetch("https://the-trivia-api.com/v2/questions")
    .then(res => res.json())
    .then(res => {
      console.log(res);
      setData(res)
           
    }).catch(err => {
      console.log(err);
      setErr(true)
      
    }).finally(()=>{
      setLoading(false)

    })


  }, [])

  const nextQuestion = ()=>{
    const selectedOpt = input.current.find(item => item && item.checked)
    console.log(selectedOpt.value);
    
    if (selectedOpt.value === data[currentIndex].correctAnswer) {
      console.log("correct Answer");
      setScore(prev => prev + 10)
    } else{
      console.log("Incorrct Answer");
    }
    
    
    if (currentIndex < 9) {
      setCurrentIndex(prev => prev + 1)
      
    } else {
      setResult(true)
    }
  }
  return (
    <>
    <h1>Quizz App</h1>
    {loading && <h1>Loading ......</h1>}
    {err && <h1>Error Occured</h1>}
    {result && <h1>{score} / 100</h1> }
    {!result && data && <div>
      <h1>Q:{currentIndex + 1} {data[currentIndex].question.text} </h1>
      <h1>Ans:{currentIndex + 1} {data[currentIndex].correctAnswer}</h1>
    {shuffleArray([...data[currentIndex].incorrectAnswers, data[currentIndex].correctAnswer]).map((item, index)=>{
      return <div key={index}> 
      <input 
      type="radio"
      name='quizz'
      value={item}
      id={index}
      ref={el => (input.current[index] = el)}
      />
      <label htmlFor={index}>{item}</label>
      </div>

      
    })}  
    
    <button onClick={nextQuestion}>Next</button>
      </div>}
    </>
  )
}

export default App