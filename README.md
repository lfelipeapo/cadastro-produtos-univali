Sistema de Cadastro de Itens 🛒
Olá! Este é o meu projeto para um desafio de programação: uma aplicação completa para cadastrar e gerenciar itens, construída do zero com React.js.

O objetivo era criar um sistema que não fosse apenas funcional, mas também com uma interface agradável, intuitivo de usar e com um código bem estruturado por trás. Foi um projeto super divertido de desenvolver e um ótimo exercício de programação.

✨ O que a aplicação faz?
A aplicação permite um controle de inventário simples e eficaz. Com ela, você pode:

Listar todos os itens em uma tabela organizada e fácil de ler. Itens vencidos ganham um destaque especial para você não se perder!

Cadastrar novos produtos através de um formulário inteligente, com campos que se adaptam às suas escolhas.

Editar ou excluir qualquer item com apenas alguns cliques.

Manter seus dados salvos diretamente no navegador, graças ao LocalStorage. Pode fechar a aba sem medo de perder seu trabalho.

🎯 Regras e Validações
A parte mais interessante foi implementar todas as regras de negócio para garantir que os dados inseridos fossem sempre válidos. O formulário valida tudo em tempo real:

Nome do Item: Apenas letras, com no máximo 50 caracteres.

Unidade de Medida: A escolha (Litro, Quilograma ou Unidade) muda o comportamento do campo de quantidade.

Quantidade: Aceita decimais para lt e kg, mas apenas números inteiros para un.

Preço: Formatado automaticamente como moeda brasileira (R$).

Datas: O sistema não permite que a data de fabricação seja posterior à de validade e ainda avisa se um produto perecível já está vencido no momento do cadastro.

🛠️ Ferramentas que usei no projeto
Para dar vida a este sistema, utilizei algumas das tecnologias mais modernas do ecossistema JavaScript:

React.js: A biblioteca principal que estrutura toda a aplicação.

React Router DOM: Para criar a navegação entre a página de listagem e o formulário.

Tailwind CSS: Para construir uma interface bonita e totalmente responsiva de forma ágil.

Lucide React: Para os ícones, que deixam a interface mais clara e amigável.

Vite: Como ferramenta de build, garantindo um ambiente de desenvolvimento rápido e uma versão final otimizada.

🚀 Como rodar o projeto na sua máquina
Quer testar a aplicação? É super simples! Você só precisa ter o Node.js (v18 ou superior) instalado.

Clone o repositório e instale as dependências:

# Usando npm
npm install

# Ou, se preferir pnpm
pnpm install

Inicie o servidor de desenvolvimento:

# Usando npm
npm run dev --legacy-peer-deps

# Ou com pnpm
pnpm run dev --legacy-peer-deps

Pronto! Agora é só abrir seu navegador e acessar http://localhost:5173.

📂 Organização do Código
Gosto de manter o código limpo e organizado para que qualquer pessoa (incluindo o meu "eu" do futuro) consiga entender facilmente. A estrutura segue os padrões da comunidade React:

src/
├── components/   # Peças reutilizáveis (botões, inputs, menu...)
├── context/      # Onde o estado global dos itens é gerenciado
├── pages/        # As duas páginas principais: Listagem e Formulário
├── App.jsx       # Componente raiz que une tudo
└── main.jsx      # Ponto de entrada da aplicação

Essa separação ajuda a manter a lógica isolada e facilita a manutenção e a criação de novas funcionalidades no futuro.

Espero que goste do resultado! Se tiver qualquer dúvida ou feedback, será um prazer conversar.
