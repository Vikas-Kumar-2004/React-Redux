import { useState } from 'react'

import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, incrementByAmount, reset } from './features/counter/counterSlice';

function App() {
  const [amount, setAmount] = useState(0);
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  function handleIncrementClick() {
    dispatch(increment()); // increment action ko dispatch krna chahta hu
  }

  function handleDecrementClick() {
    dispatch(decrement())

  }
  function handleResetClick() {
    dispatch(reset())

  }
  function handleIncAmountClick(){
    dispatch(incrementByAmount(amount));
  }

  return (
    <>
      <div className='container'>
        <button onClick={handleIncrementClick}>+</button>
        <p>Count:{count}</p>
        <button onClick={handleDecrementClick}>-</button>
        <br />
        <br />
        <button onClick={handleResetClick}>Reset</button>
        <br />
        <input type="Number" value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder='Enter amount'
        />
        <br />
        <br />
        <button onClick={handleIncAmountClick}>Increment by Amount</button>

      </div>

    </>
  )
}

export default App
