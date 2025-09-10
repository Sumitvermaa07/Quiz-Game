import React, { useState } from 'react';

function Calculator() {
  const [calval, setCalval] = useState('');

  const btnarray = [
    1, 2, 3, '+',
    4, 5, 6, '-',
    7, 8, 9, '*',
    '%', 0, '.', '=',
    'AC', 'DEL', '/', '00'
  ];

  function updateCalcInpu(btnval) {
    if (btnval === 'AC') {
      setCalval('');
    } else if (btnval === 'DEL') {
      setCalval(calval.slice(0, -1));
    } else if (btnval === '=') {
      try {
        const result = eval(calval);
        setCalval(result.toString());
      } catch {
        setCalval('Error');
      }
    } else {
      let updatedText = calval + btnval;
      setCalval(updatedText);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200">
      <div className="w-[320px] bg-white rounded-xl shadow-xl p-6">
        <input
          value={calval}
          type="text"
          className="w-full h-14 mb-6 text-right text-2xl px-4 border border-gray-300 rounded bg-gray-100 focus:outline-none"
          readOnly
        />
        <div className="grid grid-cols-4 gap-4">
          {btnarray.map((val, index) => (
            <button
              key={index}
              className={`py-4 text-xl font-semibold rounded shadow 
                ${
                  val === '='
                    ? 'bg-blue-500 text-white hover:bg-blue-600'
                    : val === 'AC' || val === 'DEL'
                    ? 'bg-red-500 text-white hover:bg-red-600'
                    : 'bg-gray-100 hover:bg-gray-300'
                }`}
              onClick={() => updateCalcInpu(val)}
            >
              {val}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Calculator;


// import React, { useState } from 'react'

// function Calculator() {

// const[bgcolor,  setcolor] = useState('bg-orange-500');

// const[calcval, setcalcval] = useState('');

// function chnageColor(){
//     setcolor('bg-red-500');
// }

// let btnarr = [1,2,3,'+',4,5,6,'-',7,8,9,'*','%','0','.','=','AC','DEL','/','00'];

// function updateCalcInpu(bntval){

//     let updatedText =  calcval + bntval;

//     if(bntval == '='){
//         updatedText = eval(calcval);
//     }
    
//     setcalcval(updatedText)
// }
//   return (
//     <>
//     <div>

//         <div className={${bgcolor} h-[20px]}>

//         </div>

//         <button onClick={chnageColor}>Click Me</button>
      
//     </div>

//     <div>

//         <div className='w-[400px] bg-gray-300 m-auto pb-[50px] text-center'>

//         <input type="text" value={calcval} className='w-[80%] mt-[10px] border-2 text-end' placeholder='0.00'></input>

//         <div className='grid grid-cols-4 w-[300px] m-auto mt-[40px] gap-[20px]'>

//             {
//                 btnarr.map((val)=>(

//                     <div className='bg-orange-700 text-white text-center' onClick={()=> updateCalcInpu(val)}>{val}</div>

//                 ))
//             }


//         </div>

//         </div>

//     </div>

//     </>
//   )
// }

// export default Calculator