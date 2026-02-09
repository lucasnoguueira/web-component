# Web Components Collection

Coleção de Web Components nativos reutilizáveis, desenvolvidos com Custom Elements API, Shadow DOM e JavaScript puro. Sem dependências externas.

## 📌 Por que Web Components?

- **Framework-agnostic**: Funciona com React, Vue, Angular ou JavaScript puro
- **Encapsulamento**: Shadow DOM protege estilos e estrutura interna
- **Reutilização**: Escreva uma vez, use em qualquer lugar
- **Padrões Web Nativos**: Sem bibliotecas externas ou frameworks pesados
- **Performance**: Menor overhead e melhor eficiência

## 🌐 Compatibilidade

Suportado nativamente em todos os navegadores modernos:

- Chrome/Edge 79+
- Firefox 63+
- Safari 13.1+
- Opera 66+

---

## 📦 Componentes Disponíveis

### 1. Global Footer (`<global-footer>`)

Componente de rodapé responsivo com copyright dinâmico e links customizáveis.

#### Instalação e Uso

```html
<script src="global-footer.js"></script>
<global-footer></global-footer>
```

#### Características

- Design responsivo (adapta-se automaticamente a mobile)
- Copyright com ano atualizado automaticamente
- Links com segurança (`rel="noopener noreferrer"`)
- Totalmente customizável via CSS Variables

#### Customização (CSS Variables)

```css
:root {
  --spacing-16: 1rem;
  --spacing-24: 1.5rem;
  --spacing-32: 2rem;
  --spacing-56: 3.5rem;
  --spacing-108: 6.75rem;
  --color-text-primary: #333;
  --color-light-gray: #f5f5f5;
  --font-size-14: 14px;
}
```

---

### 2. FAQ Components (`<faq-list>` e `<faq-item>`)

Sistema completo de FAQ com accordion, controle de visibilidade e botão "Ver mais".

#### Instalação e Uso

```html
<script src="faq-component.js" defer></script>

<faq-list visible="3" more-items="all">
  <faq-item>
    <h3 slot="question">Como faço para resetar minha senha?</h3>
    <p slot="answer">
      Você pode resetar sua senha clicando em "Esqueci minha senha" na tela de
      login.
    </p>
  </faq-item>

  <faq-item>
    <h3 slot="question">Quais são as formas de pagamento?</h3>
    <ul slot="answer">
      <li>Cartão de Crédito</li>
      <li>Boleto Bancário</li>
      <li>PIX</li>
    </ul>
  </faq-item>
</faq-list>
```

#### Atributos do `<faq-list>`

| Atributo     | Tipo              | Padrão  | Descrição                                                |
| ------------ | ----------------- | ------- | -------------------------------------------------------- |
| `visible`    | `number`          | `3`     | Quantidade de itens exibidos inicialmente                |
| `more-items` | `number` \| `str` | `'all'` | Itens extras ao clicar em "Ver mais" (número ou `'all'`) |

#### Slots do `<faq-item>`

| Slot       | Descrição                                               |
| ---------- | ------------------------------------------------------- |
| `question` | Texto da pergunta (use `<h3>` ou `<span>`)              |
| `answer`   | Conteúdo da resposta (aceita HTML: `<p>`, `<ul>`, etc.) |

#### Eventos

**`faq-toggle`**: Disparado ao clicar em "Ver mais/Ver menos"

- `detail.expanded`: `boolean` (true = expandido, false = recolhido)

#### Características

- Accordion nativo com `<details>` e `<summary>` para acessibilidade
- Controle automático de visibilidade
- Botão "Ver mais/menos" com lógica inteligente
- Apenas um item aberto por vez
- Animações suaves de abertura/fechamento
- Responsivo e mobile-first

---

## 🚀 Tecnologias Utilizadas

- **Custom Elements API**: Criação de elementos HTML customizados
- **Shadow DOM**: Encapsulamento de estilos e estrutura
- **Constructable Stylesheets**: Performance otimizada de estilos
- **HTML Templates**: Clonagem eficiente de conteúdo
- **JavaScript ES6+**: Classes, métodos privados e arrow functions

## 📝 Licença

Este projeto está disponível sob a licença MIT.

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se livre para abrir issues ou pull requests.

---

Desenvolvido com ❤️ usando Web Components nativos
