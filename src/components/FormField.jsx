import { useState } from 'react';
import { AlertCircle } from 'lucide-react';

const FormField = ({
  label,
  name,
  type,
  value,
  onChange,
  error,
  required = false,
  options = [],
  addon,
  placeholder,
  maxLength,
  step
}) => {
  const [displayValue, setDisplayValue] = useState(value);

  const formatCurrency = (value) => {
    // Remove tudo que não é dígito
    const numbers = value.replace(/\D/g, '');
    
    // Converte para centavos
    const cents = parseInt(numbers) || 0;
    
    // Converte para reais
    const reais = cents / 100;
    
    // Formata como moeda brasileira
    return reais.toLocaleString('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  const handleCurrencyChange = (e) => {
    const inputValue = e.target.value;
    const formatted = formatCurrency(inputValue);
    setDisplayValue(formatted);
    
    // Converte de volta para número para o estado
    const numbers = inputValue.replace(/\D/g, '');
    const cents = parseInt(numbers) || 0;
    const reais = cents / 100;
    
    onChange(reais.toString());
  };

  const handleChange = (e) => {
    const newValue = type === 'checkbox' ? e.target.checked : e.target.value;
    
    if (type === 'currency') {
      handleCurrencyChange(e);
    } else {
      onChange(newValue);
    }
  };

  const renderInput = () => {
    const baseClasses = `w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
      error ? 'border-red-500' : 'border-gray-300'
    }`;

    switch (type) {
      case 'select':
        return (
          <select
            id={name}
            name={name}
            value={value}
            onChange={handleChange}
            className={baseClasses}
            required={required}
          >
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );

      case 'checkbox':
        return (
          <div className="flex items-center">
            <input
              type="checkbox"
              id={name}
              name={name}
              checked={value}
              onChange={handleChange}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              required={required}
            />
            <label htmlFor={name} className="ml-2 text-sm text-gray-700">
              Este produto é perecível
            </label>
          </div>
        );

      case 'currency':
        return (
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <span className="text-gray-500 sm:text-sm">R$</span>
            </div>
            <input
              type="text"
              id={name}
              name={name}
              value={type === 'currency' ? formatCurrency(value.toString()) : value}
              onChange={handleChange}
              className={`${baseClasses} pl-12`}
              placeholder={placeholder}
              required={required}
            />
          </div>
        );

      case 'number':
        return (
          <div className="relative">
            <input
              type="number"
              id={name}
              name={name}
              value={value}
              onChange={handleChange}
              className={addon ? `${baseClasses} pr-12` : baseClasses}
              placeholder={placeholder}
              step={step}
              min="0"
              required={required}
            />
            {addon && (
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <span className="text-gray-500 sm:text-sm">{addon}</span>
              </div>
            )}
          </div>
        );

      default:
        return (
          <input
            type={type}
            id={name}
            name={name}
            value={value}
            onChange={handleChange}
            className={baseClasses}
            placeholder={placeholder}
            maxLength={maxLength}
            required={required}
          />
        );
    }
  };

  return (
    <div className="space-y-1">
      {type !== 'checkbox' && (
        <label htmlFor={name} className="block text-sm font-medium text-gray-700">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      {renderInput()}
      
      {error && (
        <div className="flex items-center gap-1 text-red-600 text-sm">
          <AlertCircle size={16} />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};

export default FormField;

