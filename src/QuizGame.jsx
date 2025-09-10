import React from 'react'
import {data} from './QuizData'
import { useState } from 'react'

function QuizGame() {
    const[dataindex, setDataindex] = useState(data);
    const [index,setindex]=useState(0);
    const [score,setscore]=useState(0);



    const next=()=>{
        if(index<dataindex.length-1){
            setindex(index+1);
          
        }else{
            document.querySelector('.score').innerHTML = `<P>Your Score : ${score}</p>`;
            document.querySelector('.question').innerHTML = "";
            let nextt = document.querySelector('#nextt');
            nextt.innerHTML = "play again";
            nextt.classList.add('restart');

            const restart = document.querySelector('.restart');
            restart.addEventListener('click',()=>{
                setindex(0);
                setscore(0);
                document.querySelector('.question').innerHTML = " ";
                document.querySelector('.score').innerHTML = "";
            })
            nextt.removeEventListener('click',next);
        }
       
        const checked = document.querySelectorAll('.checkedValue');
        checked.forEach((curval) => {
            curval.checked = false;
        });
        
    }
  
    const handleinput =(e)=>{
        let ChooseVal =e.target.value;
     if (ChooseVal===dataindex[index].ans)
        setscore(score+1);else
        setscore(score-1);      
    }
  return (

   <div> <h2>Quize Game</h2>
   <div className='container max-w-xl mx-auto bg-white shadow-md rounded-lg p-6 mt-10'>
    
  <div className='question mb-6'>
    <h1 className='text-xl font-semibold text-gray-800'>{dataindex[index].q}</h1>
  </div>

  <div className='options flex items-center p-3 border rounded-lg mb-3 hover:bg-gray-50'>
    <input
      type="radio"
      name='option'
      id='option1'
      onChange={handleinput}
      className='checkedValue mr-3 accent-blue-500'
      value={dataindex[index].a}
    />
    <p className='text-gray-700'>{dataindex[index].a}</p>
  </div>

  <div className='options flex items-center p-3 border rounded-lg mb-3 hover:bg-gray-50'>
    <input
      type="radio"
      name='option'
      id='option2'
      onChange={handleinput}
      className='checkedValue mr-3 accent-blue-500'
      value={dataindex[index].b}
    />
    <p className='text-gray-700'>{dataindex[index].b}</p>
  </div>

  <div className='options flex items-center p-3 border rounded-lg mb-3 hover:bg-gray-50'>
    <input
      type="radio"
      name='option'
      id='option3'
      onChange={handleinput}
      className='checkedValue mr-3 accent-blue-500'
      value={dataindex[index].c}
    />
    <p className='text-gray-700'>{dataindex[index].c}</p>
  </div>

  <div className='options flex items-center p-3 border rounded-lg mb-6 hover:bg-gray-50'>
    <input
      type="radio"
      name='option'
      id='option4'
      onChange={handleinput}
      className='checkedValue mr-3 accent-blue-500'
      value={dataindex[index].d}
    />
    <p className='text-gray-700'>{dataindex[index].d}</p>
  </div>

  <div className='score'>
    
  </div>

  <div className='btn text-right' onClick={next} id='nextt'>
    <button className='bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded transition'>
      Next
    </button>
  </div>
</div>
</div>
  )
}

export default QuizGame
