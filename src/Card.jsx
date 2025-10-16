import { useState } from 'react';

import Counter from './Counter';
import Title from './Title';
import ResetButton from './ResetButton';
import CountButton from './CountButton';
import ButtonContainer from './ButtonContainer';

function Card() {
  const [count, setCount] = useState(0);
  return (
    <div className="card">
      <div className="card-body">
        <Title />
        <Counter count={count} />
        <ResetButton setCount={setCount} />
        <ButtonContainer>
          <CountButton type="decrement" setCount={setCount} />
          <CountButton type="increment" setCount={setCount} />
        </ButtonContainer>
      </div>
    </div>
  );
}

export default Card;
