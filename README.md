# 🎲 DataSigma: Plataforma de Análise e Probabilidade Estatística (V2.0)

**DataSigma** é uma plataforma de cálculo estatístico interativa e responsiva, projetada para simplificar a análise de dados, desde a entrada até a visualização. Com ela, você pode inserir seus dados de forma intuitiva e obter instantaneamente uma ampla gama de métricas estatísticas, análises e visualizações, tornando a estatística acessível para estudantes, professores e profissionais.

O projeto foi desenvolvido como parte das atividades da disciplina de **Estatística Aplicada** no **2º Semestre do Curso de Análise e Desenvolvimento de Sistemas (ADS)** da Fatec Jundiaí.

## 🌟 Recursos Principais

O **DataSigma** combina ferramentas robustas de Estatística Descritiva com os principais modelos de Distribuição de Probabilidade, conforme exigido pela disciplina.

### Fluxo de Análise Simplificado

A plataforma guia o usuário através de um fluxo lógico e direto:

1.  **Escolha do Método de Entrada**: A tela inicial oferece três opções claras para iniciar a análise, adaptando-se a diferentes tipos de dados:
    * **Agrupamento Discreto**: Para dados pontuais e suas frequências.
    * **Agrupamento em Classes**: Para dados divididos em intervalos (classes).
2.  **Entrada de Dados Flexível**: Insira seus dados de forma intuitiva:
    * **Modo Tabela**: Ideal para dados já tabulados. Use uma interface de tabela com colunas dedicadas para os valores (Xi) e suas frequências (Fi).
    * **Modo Texto**: Perfeito para dados brutos e não organizados. Cole ou digite todos os seus dados em uma única caixa de texto, separados por vírgulas.
    * **Modo Classes**: Específico para dados agrupados em classes. Insira o limite inferior (Li), o limite superior (Ls) e a frequência individual (Fi) de cada classe.

### Análise Estatística Completa

DataSigma processa os dados inseridos e calcula uma série de métricas essenciais, apresentadas de forma clara na seção **"Saída de Dados"**:

* **Medidas de Tendência Central**:
    * **Média**: A média aritmética simples dos seus dados.
    * **Moda**: O valor ou classe que mais se repete.
    * **Mediana**: O valor central do conjunto de dados, quando ordenado.
* **Medidas de Dispersão**:
    * **Variância**: Uma medida de quão espalhados os números estão em um conjunto de dados.
    * **Desvio-Padrão**: A raiz quadrada da variância, fornecendo uma medida de dispersão na mesma unidade dos dados.
    * **Coeficiente de Variação**: Medida de dispersão relativa, expressa como uma porcentagem.
 
* **Modas em Agrupamento de Classes**:
  * **Moda Bruta**
  * **Moda de Czuber**

### Visualizações Interativas

Além dos cálculos, a plataforma gera visualizações dinâmicas que ajudam a entender a distribuição dos dados de forma visual e intuitiva, como **histogramas** e **gráficos de linha**.

### Experiência do Usuário

* **Histórico de Operações**: Mantenha um registro das suas análises anteriores para fácil acesso e comparação.

### 🔢 Novas Implementações: Modelos de Probabilidade e Regressão

A plataforma oferece um módulo dedicado ao cálculo de distribuições de variáveis aleatórias e modelagem.

1.  **Variáveis Aleatórias Contínuas (VAC)**:
    * **Distribuição Normal**: Cálculo de probabilidades e valores **Z** para a distribuição mais fundamental da estatística.
    * **Distribuição Exponencial**: Análise do tempo entre eventos em um processo de Poisson.
    * **Distribuição Uniforme**: Cálculo de probabilidade onde todos os valores em um intervalo possuem a mesma chance de ocorrência.
2.  **Variáveis Aleatórias Discretas (VAD)**: 
    * **Distribuição Binomial**: Cálculo de probabilidade para processos com **n** tentativas independentes e **p** probabilidade de sucesso.
    * **Distribuição de Poisson**:  Determinação da probabilidade de um número específico de eventos ocorrer em um intervalo fixo.
3.  **Modelagem**: 
    * **Regressão Linear**: Análise de relacionamento entre duas variáveis (Equação do 1º grau: Y = a + bX), crucial para a previsão e modelagem estatística.

<hr> 

## 💻 Tecnologias Utilizadas

A **DataSigma** foi construída com um conjunto de tecnologias modernas para garantir alta performance, escalabilidade e uma experiência de usuário fluida.

* **ReactJS**: Uma biblioteca que permite a organização dos códigos em TypeScript, unindo a UI/UX com a lógica de programação da aplicação.
* **TypeScript**: Uma linguagem que adiciona tipagem estática ao JavaScript, garantindo a robustez e a manutenibilidade da lógica e dos cálculos do sistema.

## 🎯 Contribuições

**Guilherme Silva**: 

Responsável pela a organização do projeto, UI/UX (Interface do Usuário), estrutura de pastas e arquivos, padronização de projetos em React (context, routes, pages, components, interfaces e types), lógica da aplicação e funcionamento do software, tal qual criou a versão em React do DataSigma: <https://github.com/gui-silva-github/dataSigmaV1>.

**Luiz Brito**:

Responsável pelas funções de cálculo estatístico (pasta calc) em TypeScript, garantindo a precisão dos algoritmos, e contribuiu pela resolução das atividades da disciplina com mock de testes, bem como, deu o pontapé inicial do projeto com TypeScript e HTML: <https://github.com/mgluizbrito/DataSigma>.

<hr>

## ↪️ Link da Aplicação

### https://data-sigma.netlify.app/
