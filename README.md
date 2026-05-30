<p align="center">
  <img src="./public/favicon.svg" alt="Logo Fila Zero" width="32" height="32">
  <br>
  <strong>Fila Zero</strong>
  <br>
  <sub>Sistema de gestão de chamados de suporte de TI</sub>
</p>

<p align="center">
  <a href="https://fila-zero.vercel.app/" target="_blank">Demonstração</a>
  ·
  <a href="https://github.com/paulopbi/fila-zero" target="_blank">Repositório</a>
  ·
  <a href="https://www.linkedin.com/in/paulopbi/" target="_blank">LinkedIn</a>
  ·
  <a href="https://github.com/paulopbi/" target="_blank">GitHub</a>
</p>

O **Fila Zero** é uma aplicação web SPA (Single Page Application) desenvolvida para otimizar e centralizar a criação e o gerenciamento de chamados de suporte de TI. A aplicação permite que usuários registrem incidentes informando título, descrição detalhada, nível de prioridade (baixa, média, alta) e status atual da solicitação. Através de uma interface dinâmica, é possível visualizar a fila de chamados na página inicial e realizar operações completas de consulta, edição e exclusão de registros.

O objetivo principal deste projeto foi aplicar conceitos avançados de arquitetura frontend modernos, com foco especial em roteamento tipado estaticamente e carregamento de dados orientado a rotas utilizando o **TanStack Router**. A implementação explora recursos como roteamento baseado no sistema de arquivos, loaders assíncronos para busca prévia de dados (data prefetching) e Error Boundaries isolados por rota para tratamento resiliente de falhas. Para viabilizar a persistência de dados no ecossistema de desenvolvimento, a API foi simulada através do **JSON Server**, garantindo um fluxo CRUD completo e fiel a um ambiente de produção real.

## Demonstração

<video src="https://github.com/user-attachments/assets/aa0eec39-bb2c-4583-bc0d-8a4b6b18d887" width="100%" autoplay loop muted playsinline></video>

> Vídeo de demonstração.

## Funcionalidades

* **Tratamento e internacionalização de dados**: Formatação automatizada de datas para o padrão brasileiro (DD/MM/AAAA) 
* **Mapeamento semântico** Cria um mapeamento semântico de propriedades do backend (como níveis de prioridade e status de chamados) para exibição correta na interface.
* **Listagem de chamados**: Visualização centralizada de todos os chamados com consumo de dados assíncrono proveniente do backend.
* **Criação de chamados**: Formulários estruturados para abertura de chamados com validação de dados em tempo de execução.
* **Edição de registros**: Modificação integral dos campos de um chamado existente com atualização de estado na API.
* **Exclusão de registros**: Remoção de chamados do banco de dados com confirmação prévia de segurança para evitar perdas acidentais.
* **Sistema de alertas**: Exibição de notificações em tempo real em caso de falhas na comunicação com a API ou erros de validação de formulários.

## Tecnologias utilizadas

* **TanStack Router**: Gerenciador de rotas com suporte nativo a type-safety, carregamento antecipado de dados e arquitetura baseada em arquivos.
* **JSON Server**: Ferramenta para simulação de uma API RESTful baseada em arquivo JSON para persistência de dados local.
* **React**: Biblioteca base para a construção de interfaces de usuário baseadas em componentes declarativos.
* **TypeScript**: Superset que adiciona tipagem estática e segurança em tempo de compilação ao código.
* **Vite**: Ferramenta de build rápida e servidora de desenvolvimento otimizada para o ecossistema frontend.
* **Tailwind CSS**: Framework CSS utilitário focado em produtividade para a estilização responsiva da interface.
* **Lucide React**: Conjunto de ícones vetoriais em formato de componentes React otimizados para a interface.
* **Biome**: Ferramenta integrada de alto desempenho para linting e formatação de código.
* **Bun**: Ambiente de execução JavaScript e gerenciador de pacotes de alta velocidade utilizado para otimização de scripts.

## Estrutura de rotas

As rotas da aplicação são fortemente tipadas e seguem a convenção baseada em arquivos:

* `/` (Página Inicial): Exibe a listagem completa e atualizada de chamados de suporte.
* `/criar`: Disponibiliza o formulário para inclusão de novos chamados no sistema.
* `/ticket/:ticketId`: Apresenta as informações detalhadas de um chamado específico, expondo as ações para edição e exclusão.
* `/editar/:ticketId`: Fornece a interface de alteração dos dados cadastrais do chamado correspondente.

## Como executar o projeto

> [!IMPORTANT]
> O projeto foi configurado originalmente utilizando o `Bun` como gerenciador de pacotes principal. Caso opte por utilizar o `NPM`, verifique a compatibilidade dos scripts declarados no arquivo `package.json`.

Para configurar e executar o projeto localmente em seu ambiente de desenvolvimento, realize o procedimento descrito abaixo.

1. Clonar o Repositório

```bash
# Clone o repositório original
git clone https://github.com/paulopbi/fila-zero.git

# Entre no diretório do projeto
cd fila-zero
```

2. Instale as dependências.

```bash
# Caso utilize o Bun
bun install

# Caso utilize o NPM
npm install
```

3. Execute a aplicação.

```bash
# Utilize o script run dev para rodar o React
bun run dev

# Utilize o script run server para rodar o JSON-Server 
bun run start
```

## Schema do backend

Os dados persistidos na API simulada seguem o contrato tipado representado pelo seguinte esquema de dados para a entidade de chamados:

```json
{
  "tickets": [
    {
      "id": "DG0JxeBbevA",
      "subject": "Meu computador não liga",
      "description": "O computador da sala 3 de engenharia não está ligando!",
      "priority": "high",
      "status": "opened",
      "created_at": "2026-05-30T00:47:39.678Z"
    }
  ]
}
```

## Licença

Este projeto utliza a licença MIT, consulte o arquivo [LICENSE](LICENSE) para mais detalhes.
