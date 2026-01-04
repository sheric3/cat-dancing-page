import { useState } from 'react';
import catImage from '../assets/images/cat.svg';
import '../styles/DancingCat.css';

function DancingCat() {
  const [isDancing, setIsDancing] = useState(true);

  const toggleDance = () => {
    setIsDancing(!isDancing);
  };

  return (
    <div className="dancing-cat-container">
      <div className={`cat-wrapper ${isDancing ? 'dancing' : ''}`}>
        <img src={catImage} alt="Dancing Cat" className="cat-image" />
      </div>

      <button className="control-button" onClick={toggleDance}>
        {isDancing ? '일시정지' : '춤추기'}
      </button>
    </div>
  );
}

export default DancingCat;
