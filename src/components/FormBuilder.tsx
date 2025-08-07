import React, { useState } from 'react';

interface FormConfig {
  input: number;
  textarea: number;
  checkbox: number;
}

const FormBuilder: React.FC = () => {
  const [formConfig, setFormConfig] = useState<FormConfig>({ input: 0, textarea: 0, checkbox: 0 });
  const [formData, setFormData] = useState<any>({});
  const [built, setBuilt] = useState(false);

  const handleChangeConfig = (field: keyof FormConfig, value: number) => {
    setFormConfig(prev => ({ ...prev, [field]: value }));
  };

  const handleBuild = () => {
    setFormData({});
    setBuilt(true);
  };

  const handleInputChange = (name: string, value: any) => {
    setFormData((prev: any) => ({ ...prev, [name]: value }));
  };

  const renderInputs = () => {
    const elements = [];

    // Render inputs
    for (let i = 0; i < formConfig.input; i++) {
      elements.push(
        <div key={`input-${i}`} className="form-group">
          <label>Input {i + 1}:</label>
          <input
            type="text"
            onChange={(e) => handleInputChange(`input-${i}`, e.target.value)}
            className="form-control"
          />
        </div>
      );
    }

    // Render textareas
    for (let i = 0; i < formConfig.textarea; i++) {
      elements.push(
        <div key={`textarea-${i}`} className="form-group">
          <label>Textarea {i + 1}:</label>
          <textarea
            onChange={(e) => handleInputChange(`textarea-${i}`, e.target.value)}
            className="form-control"
          />
        </div>
      );
    }

    // Render checkboxes
    for (let i = 0; i < formConfig.checkbox; i++) {
      const name = `checkbox-${i}`;
      elements.push(
        <div key={name} className="form-group checkbox-group">
          <label>
            <input
              type="checkbox"
              onChange={(e) => handleInputChange(name, e.target.checked)}
            />
            Checkbox {i + 1}
          </label>
        </div>
      );
    }

    return elements;
  };

  return (
    <div className="form-builder-container">
      <h2>Настройка формы</h2>
      <div className="config-section">
        <div className="config-item">
          <label>Input:</label>
          <input
            type="number"
            min={0}
            value={formConfig.input}
            onChange={(e) => handleChangeConfig('input', parseInt(e.target.value) || 0)}
            className="number-input"
          />
        </div>
        <div className="config-item">
          <label>Textarea:</label>
          <input
            type="number"
            min={0}
            value={formConfig.textarea}
            onChange={(e) => handleChangeConfig('textarea', parseInt(e.target.value) || 0)}
            className="number-input"
          />
        </div>
        <div className="config-item">
          <label>Checkbox:</label>
          <input
            type="number"
            min={0}
            value={formConfig.checkbox}
            onChange={(e) => handleChangeConfig('checkbox', parseInt(e.target.value) || 0)}
            className="number-input"
          />
        </div>
        <button className="btn" onClick={handleBuild}>Build</button>
      </div>

      {built && (
        <div className="dynamic-form">
          <h3>Созданная форма</h3>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert('Форма отправлена!');
            }}
          >
            {renderInputs()}
            <button type="submit" className="btn">Отправить</button>
          </form>
        </div>
      )}
    </div>
  );
};

export default FormBuilder;