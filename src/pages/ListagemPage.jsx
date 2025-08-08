import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useItems } from '../context/ItemsContext';
import { Button } from '@/components/ui/button';
import { Edit, Trash2, Plus, AlertTriangle } from 'lucide-react';
import ConfirmDialog from '../components/ConfirmDialog';
import Notification from '../components/Notification';

const ListagemPage = () => {
  const { items, deleteItem } = useItems();
  const [confirmDialog, setConfirmDialog] = useState({ open: false, itemId: null, itemName: '' });
  const [notification, setNotification] = useState({ open: false, message: '', type: 'success' });

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  const formatQuantity = (quantity, unit) => {
    const unitMap = {
      'Litro': 'lt',
      'Quilograma': 'kg',
      'Unidade': 'un'
    };
    
    if (unit === 'Unidade') {
      return `${Math.floor(quantity)} ${unitMap[unit]}`;
    }
    return `${quantity.toFixed(3)} ${unitMap[unit]}`;
  };

  const isExpired = (item) => {
    if (!item.perecivel || !item.dataValidade) return false;
    const today = new Date();
    const validadeDate = new Date(item.dataValidade);
    return validadeDate < today;
  };

  const handleDeleteClick = (item) => {
    setConfirmDialog({
      open: true,
      itemId: item.id,
      itemName: item.nome
    });
  };

  const handleConfirmDelete = () => {
    try {
      deleteItem(confirmDialog.itemId);
      setNotification({
        open: true,
        message: 'Item excluído com sucesso!',
        type: 'success'
      });
    } catch (error) {
      setNotification({
        open: true,
        message: 'Erro ao excluir item. Tente novamente.',
        type: 'error'
      });
    }
    setConfirmDialog({ open: false, itemId: null, itemName: '' });
  };

  const handleCancelDelete = () => {
    setConfirmDialog({ open: false, itemId: null, itemName: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Listagem de Itens</h1>
          <p className="text-gray-600 mt-1">Gerencie todos os itens cadastrados</p>
        </div>
        <Link to="/formulario">
          <Button className="flex items-center gap-2">
            <Plus size={20} />
            Adicionar Item
          </Button>
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <Plus size={64} className="mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Nenhum item cadastrado
          </h3>
          <p className="text-gray-600 mb-4">
            Comece adicionando seu primeiro item ao sistema.
          </p>
          <Link to="/formulario">
            <Button>Cadastrar Primeiro Item</Button>
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Nome do Item
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Quantidade
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Preço
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Perecível
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Data Fabricação
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Data Validade
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {items.map((item) => (
                  <tr key={item.id} className={isExpired(item) ? 'bg-red-50' : ''}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        {isExpired(item) && (
                          <AlertTriangle className="text-red-500 mr-2" size={16} />
                        )}
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {item.nome}
                          </div>
                          {isExpired(item) && (
                            <div className="text-xs text-red-600">
                              Produto vencido
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {formatQuantity(item.quantidade, item.unidadeMedida)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {formatCurrency(item.preco)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        item.perecivel 
                          ? 'bg-yellow-100 text-yellow-800' 
                          : 'bg-green-100 text-green-800'
                      }`}>
                        {item.perecivel ? 'Sim' : 'Não'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {formatDate(item.dataFabricacao)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {item.dataValidade ? formatDate(item.dataValidade) : '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                      <Link to={`/formulario/${item.id}`}>
                        <Button variant="outline" size="sm" className="inline-flex items-center gap-1">
                          <Edit size={14} />
                          Editar
                        </Button>
                      </Link>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="inline-flex items-center gap-1 text-red-600 hover:text-red-700 hover:bg-red-50"
                        onClick={() => handleDeleteClick(item)}
                      >
                        <Trash2 size={14} />
                        Excluir
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={confirmDialog.open}
        title="Confirmar Exclusão"
        message={`Tem certeza que deseja excluir o item "${confirmDialog.itemName}"? Esta ação não pode ser desfeita.`}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />

      <Notification
        open={notification.open}
        message={notification.message}
        type={notification.type}
        onClose={() => setNotification({ open: false, message: '', type: 'success' })}
      />
    </div>
  );
};

export default ListagemPage;

