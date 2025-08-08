import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useItems } from '../context/ItemsContext';
import { Button } from '@/components/ui/button';
import { Save, X } from 'lucide-react';
import FormField from '../components/FormField';
import Notification from '../components/Notification';

const FormularioPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { addItem, updateItem, getItem } = useItems();
  const isEditing = Boolean(id);

  const [formData, setFormData] = useState({
    nome: '',
    unidadeMedida: '',
    quantidade: '',
    preco: '',
    perecivel: false,
    dataValidade: '',
    dataFabricacao: ''
  });

  const [errors, setErrors] = useState({});
  const [notification, setNotification] = useState({ open: false, message: '', type: 'success' });

  // Carregar dados do item para edição
  useEffect(() => {
    if (isEditing) {
      const item = getItem(id);
      if (item) {
        setFormData(item);
      } else {
        navigate('/listagem');
      }
    }
  }, [id, isEditing, getItem, navigate]);

  const validateField = (name, value) => {
    const newErrors = { ...errors };

    switch (name) {
      case 'nome':
        if (!value.trim()) {
          newErrors.nome = 'Nome do item é obrigatório';
        } else if (value.length > 50) {
          newErrors.nome = 'Nome deve ter no máximo 50 caracteres';
        } else if (!/^[a-zA-ZÀ-ÿ\s]+$/.test(value)) {
          newErrors.nome = 'Nome deve conter apenas letras';
        } else {
          delete newErrors.nome;
        }
        break;

      case 'unidadeMedida':
        if (!value) {
          newErrors.unidadeMedida = 'Unidade de medida é obrigatória';
        } else {
          delete newErrors.unidadeMedida;
        }
        break;

      case 'quantidade':
        if (formData.unidadeMedida) {
          if (formData.unidadeMedida === 'Unidade') {
            if (value && !Number.isInteger(Number(value))) {
              newErrors.quantidade = 'Quantidade deve ser um número inteiro para unidade';
            } else {
              delete newErrors.quantidade;
            }
          } else {
            if (value && !/^\d+(\.\d{1,3})?$/.test(value)) {
              newErrors.quantidade = 'Quantidade deve ter no máximo 3 casas decimais';
            } else {
              delete newErrors.quantidade;
            }
          }
        }
        break;

      case 'preco':
        if (!value) {
          newErrors.preco = 'Preço é obrigatório';
        } else if (isNaN(value) || Number(value) <= 0) {
          newErrors.preco = 'Preço deve ser um valor válido maior que zero';
        } else {
          delete newErrors.preco;
        }
        break;

      case 'dataValidade':
        if (formData.perecivel && !value) {
          newErrors.dataValidade = 'Data de validade é obrigatória para produtos perecíveis';
        } else if (value) {
          const validadeDate = new Date(value);
          const today = new Date();
          const fabricacaoDate = formData.dataFabricacao ? new Date(formData.dataFabricacao) : null;
          
          if (validadeDate < today) {
            newErrors.dataValidade = 'Produto vencido - data de validade inferior à data atual';
          } else if (fabricacaoDate && validadeDate <= fabricacaoDate) {
            newErrors.dataValidade = 'Data de validade deve ser posterior à data de fabricação';
          } else {
            delete newErrors.dataValidade;
          }
        } else {
          delete newErrors.dataValidade;
        }
        break;

      case 'dataFabricacao':
        if (!value) {
          newErrors.dataFabricacao = 'Data de fabricação é obrigatória';
        } else {
          const fabricacaoDate = new Date(value);
          const validadeDate = formData.dataValidade ? new Date(formData.dataValidade) : null;
          
          if (formData.perecivel && validadeDate && fabricacaoDate >= validadeDate) {
            newErrors.dataFabricacao = 'Data de fabricação deve ser anterior à data de validade';
          } else {
            delete newErrors.dataFabricacao;
          }
        }
        break;

      default:
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Validar campo em tempo real
    setTimeout(() => validateField(name, value), 100);
    
    // Limpar quantidade quando mudar unidade de medida
    if (name === 'unidadeMedida') {
      setFormData(prev => ({ ...prev, quantidade: '' }));
      setErrors(prev => ({ ...prev, quantidade: undefined }));
    }
    
    // Limpar data de validade quando produto não for perecível
    if (name === 'perecivel' && !value) {
      setFormData(prev => ({ ...prev, dataValidade: '' }));
      setErrors(prev => ({ ...prev, dataValidade: undefined }));
    }
  };

  const validateForm = () => {
    const fields = ['nome', 'unidadeMedida', 'preco', 'dataFabricacao'];
    if (formData.perecivel) {
      fields.push('dataValidade');
    }

    let isValid = true;
    fields.forEach(field => {
      if (!validateField(field, formData[field])) {
        isValid = false;
      }
    });

    return isValid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      setNotification({
        open: true,
        message: 'Por favor, corrija os erros no formulário antes de salvar.',
        type: 'error'
      });
      return;
    }

    try {
      const itemData = {
        ...formData,
        quantidade: Number(formData.quantidade) || 0,
        preco: Number(formData.preco)
      };

      if (isEditing) {
        updateItem(id, itemData);
        setNotification({
          open: true,
          message: 'Item atualizado com sucesso!',
          type: 'success'
        });
      } else {
        addItem(itemData);
        setNotification({
          open: true,
          message: 'Item cadastrado com sucesso!',
          type: 'success'
        });
      }

      setTimeout(() => {
        navigate('/listagem');
      }, 1500);
    } catch (error) {
      setNotification({
        open: true,
        message: 'Erro ao salvar item. Tente novamente.',
        type: 'error'
      });
    }
  };

  const handleCancel = () => {
    navigate('/listagem');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          {isEditing ? 'Editar Item' : 'Cadastrar Novo Item'}
        </h1>
        <p className="text-gray-600 mt-1">
          {isEditing ? 'Atualize as informações do item' : 'Preencha os dados do novo item'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 space-y-6">
        <FormField
          label="Nome do Item"
          name="nome"
          type="text"
          value={formData.nome}
          onChange={(value) => handleInputChange('nome', value)}
          error={errors.nome}
          required
          maxLength={50}
          placeholder="Digite o nome do item (apenas letras)"
        />

        <FormField
          label="Unidade de Medida"
          name="unidadeMedida"
          type="select"
          value={formData.unidadeMedida}
          onChange={(value) => handleInputChange('unidadeMedida', value)}
          error={errors.unidadeMedida}
          required
          options={[
            { value: '', label: 'Selecione uma unidade' },
            { value: 'Litro', label: 'Litro' },
            { value: 'Quilograma', label: 'Quilograma' },
            { value: 'Unidade', label: 'Unidade' }
          ]}
        />

        <FormField
          label="Quantidade"
          name="quantidade"
          type="number"
          value={formData.quantidade}
          onChange={(value) => handleInputChange('quantidade', value)}
          error={errors.quantidade}
          addon={
            formData.unidadeMedida === 'Litro' ? 'lt' :
            formData.unidadeMedida === 'Quilograma' ? 'kg' : 
            formData.unidadeMedida === 'Unidade' ? 'un' : ''
          }
          step={formData.unidadeMedida === 'Unidade' ? '1' : '0.001'}
          placeholder={
            formData.unidadeMedida === 'Unidade' 
              ? 'Digite um número inteiro'
              : 'Digite um número (até 3 casas decimais)'
          }
        />

        <FormField
          label="Preço"
          name="preco"
          type="currency"
          value={formData.preco}
          onChange={(value) => handleInputChange('preco', value)}
          error={errors.preco}
          required
          placeholder="0,00"
        />

        <FormField
          label="Produto Perecível"
          name="perecivel"
          type="checkbox"
          value={formData.perecivel}
          onChange={(value) => handleInputChange('perecivel', value)}
          required
        />

        {formData.perecivel && (
          <FormField
            label="Data de Validade"
            name="dataValidade"
            type="date"
            value={formData.dataValidade}
            onChange={(value) => handleInputChange('dataValidade', value)}
            error={errors.dataValidade}
            required
          />
        )}

        <FormField
          label="Data de Fabricação"
          name="dataFabricacao"
          type="date"
          value={formData.dataFabricacao}
          onChange={(value) => handleInputChange('dataFabricacao', value)}
          error={errors.dataFabricacao}
          required
        />

        <div className="flex gap-4 pt-4">
          <Button type="submit" className="flex items-center gap-2">
            <Save size={20} />
            {isEditing ? 'Atualizar' : 'Salvar'}
          </Button>
          <Button 
            type="button" 
            variant="outline" 
            onClick={handleCancel}
            className="flex items-center gap-2"
          >
            <X size={20} />
            Cancelar
          </Button>
        </div>
      </form>

      <Notification
        open={notification.open}
        message={notification.message}
        type={notification.type}
        onClose={() => setNotification({ open: false, message: '', type: 'success' })}
      />
    </div>
  );
};

export default FormularioPage;

