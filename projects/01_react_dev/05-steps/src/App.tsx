import React, { FC, useState } from 'react';
import './App.css';

const messages: string[] = [
   'Learn React ⚛️',
   'Apply for jobs 💼',
   'Invest your new income 💰',
];

type Step = 1 | 2 | 3;
const App: FC = () => {
   const [step, setStep] = useState<Step>(1);

   function handlePrevious(): void {
      setStep((PrevState) => (PrevState === 1 ? 3 : PrevState - 1) as Step);
      // alert('Previous button clicked');
   }
   function handleNext(): void {
      setStep((PrevState) => (PrevState === 3 ? 1 : PrevState + 1) as Step);
      // alert('Next button clicked');
   }
   return (
      <div className="steps">
         <div className="numbers">
            <div className={`${step === 1 ? 'active' : ''}`}>1</div>
            <div className={`${step === 2 ? 'active' : ''}`}>2</div>
            <div className={`${step === 3 ? 'active' : ''}`}>3</div>
         </div>
         <p className="message">
            Step {step}: {messages[step - 1]}
         </p>
         <div className="buttons">
            <button
               style={{ backgroundColor: '#7950f2', color: '#fff' }}
               onClick={handlePrevious}
               // onMouseEnter={() => alert('Mouse entered Previous button')}
            >
               Previous
            </button>
            <button
               style={{ backgroundColor: '#7950f2', color: '#fff' }}
               onClick={handleNext}
            >
               Next
            </button>
         </div>
      </div>
   );
};

export default App;
