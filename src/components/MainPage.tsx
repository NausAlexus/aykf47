import React from 'react';
import { useNavigate } from 'react-router-dom';

const MainPage: React.FC = () => {
  const navigate = useNavigate();

  const handleGoToForm = () => {
    navigate('/form');
  };

  return (
    <div className="main-container">
      <h1>Добро пожаловать</h1>
      <button className="btn" onClick={handleGoToForm}>FORM</button>
    </div>
  );
};

export default MainPage;