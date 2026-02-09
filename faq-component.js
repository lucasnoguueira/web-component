const DEFAULT_VISIBLE_COUNT = 3;
const MORE_TEXT = "Ver mais dúvidas";
const LESS_TEXT = "Ver menos dúvidas";

const faqItemSheet = new CSSStyleSheet();

faqItemSheet.replaceSync(`
  <style>
    :host {
      display: block;
      border-bottom: 1px solid #CCC;
      margin-bottom: 12px;
    }
    
    details {
      width: 90%;
      margin: 0 auto 1.5rem auto;
    }
    
    summary {
      text-align: left;
      font-size: 16px;
      font-weight: 400;
      color: #424242;
      cursor: pointer;
      font-family: 'Arial', sans-serif;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid #CCC;
      transition: color 0.3s ease, border-bottom-color 0.3s ease;
    }
    
    summary::-webkit-details-marker {
      display: none;
    }
    
    summary::marker {
      display: none;
    }

    ::slotted(h3),
    ::slotted(.question-text) {
      width: 100%;
      display: flex;
      font-size: 16px;
      font-weight: 400;
      color: #424242;
      font-family: 'Arial', sans-serif;
      margin: 0;
    }

    ::slotted([slot="answer"]) {
      display: block;
      margin: 0;
      padding: 0;
    }
    
    .question-text {
      width: 100%;
      display: flex;
    }
    
    .icon {
      transition: transform 0.3s ease;
      flex-shrink: 0;
      margin-left: 12px;
    }
    
    details[open] .icon {
      transform: rotate(180deg);
    }

    details[open] .answer-content {
      animation: slideDown 0.3s ease-out;
    }

    @keyframes slideDown {
      from {
        opacity: 0;
        transform: translateY(-8px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    
    .answer-content {
      padding: 16px 8px 0 8px;
      font-family: 'Arial', sans-serif;
    }
    
    .answer-content ::slotted(p),
    .answer-content ::slotted(li),
    .answer-content ::slotted(a) {
      font-weight: 400;
      font-family: 'Arial', sans-serif;
      color: #222222;
    }

    .answer-content ::slotted(p) {
      font-size: var(--font-size-16);
      font-weight: var(--font-weight-400);
      line-height: 28px;
      font-family: 'Arial', sans-serif;
      color: #222222;
      padding: 0;
      margin: 0;
    }
  </style>
`);

const faqListSheet = new CSSStyleSheet();

faqListSheet.replaceSync(`
  <style>
    :host {
      display: block;
    }
    
    .faq-container {
      width: 100%;
      margin-bottom: 1.5rem;
    }
    
    ::slotted(faq-item) {
      display: block;
    }
    
    ::slotted(faq-item.hidden-faq) {
      display: none;
    }
    
    .more-btn {
      width: max-content;
      align-items: center;
      display: flex;
      padding: 0px 20px;
      min-height: 48px;
      max-height: 48px;
      border: 1px solid #007bff;
      background-color: #007bff;
      color: #ffffff;
      border-radius: 4px;
      font-weight: 700;
      font-size: 1rem;
      transition: background-color 0.3s ease;
      min-width: 148px;
      font-family: 'Arial', sans-serif;
      cursor: pointer;
      margin: 0 auto;
    }
    
    .more-btn:hover {
      background-color: #0056b3;
      color: #ffffff;
    }
    
    .more-btn.hidden {
      display: none;
    }
  </style>
`);

class FaqItem extends HTMLElement {
  static get templateFaqItem() {
    const faqItemTemplate = document.createElement("template");

    faqItemTemplate.innerHTML = `
      <details>
        <summary>
          <h3>
            <slot name="question">Pergunta não definida</slot>
          </h3>
          <svg
            class="icon"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              d="M12 15.2l-6.6-7.5a.5.5 0 1 0-.8.6l7 8a.5.5 0 0 0 .8 0l7-8a.5.5 0 1 0-.8-.6L12 15.2z"
            />
          </svg>
        </summary>
        <div class="answer-content">
          <slot name="answer">Resposta não definida</slot>
        </div>
      </details>
    `;

    return faqItemTemplate;
  }

  constructor() {
    super();
    this.shadow = this.attachShadow({ mode: "open" });
  }

  #appendTemplateToShadow() {
    const template = FaqItem.templateFaqItem.content;
    this.shadow.adoptedStyleSheets = [faqItemSheet];
    this.shadow.appendChild(template.cloneNode(true));
  }

  close() {
    const details = this.shadow.querySelector("details");
    if (details) {
      details.open = false;
    }
  }

  connectedCallback() {
    this.#appendTemplateToShadow();

    this.shadow.querySelector("details").addEventListener("toggle", (event) => {
      if (event.target.open) {
        this.dispatchEvent(
          new CustomEvent("faq-item-opened", {
            bubbles: true,
            composed: true,
          }),
        );
      }
    });
  }
}

class FaqList extends HTMLElement {
  static get templateFaqList() {
    const faqlistTemplate = document.createElement("template");

    faqlistTemplate.innerHTML = `
      <div class="faq-container">
        <slot></slot>
      </div>
      <button class="more-btn hidden">Ver mais dúvidas</button>
    `;

    return faqlistTemplate;
  }

  #boundToggle = null;
  #visibleCount = DEFAULT_VISIBLE_COUNT;
  #moreItemsCount = "all";
  #currentVisibleCount = DEFAULT_VISIBLE_COUNT;
  #allItems = [];
  #isExpanded = false;

  constructor() {
    super();
    this.shadow = this.attachShadow({ mode: "open" });
  }

  static get observedAttributes() {
    return ["visible", "more-items"];
  }

  #appendTemplateToShadow() {
    const template = FaqList.templateFaqList.content;
    this.shadow.adoptedStyleSheets = [faqListSheet];
    this.shadow.appendChild(template.cloneNode(true));
  }

  #initializeAttributes() {
    this.#visibleCount =
      parseInt(this.getAttribute("visible"), 10) || DEFAULT_VISIBLE_COUNT;
    this.#moreItemsCount = this.getAttribute("more-items") || "all";
    this.#currentVisibleCount = this.#visibleCount;
    this.#isExpanded = false;
  }

  #setupSlotObserver() {
    const slot = this.shadow.querySelector("slot");
    slot.addEventListener("slotchange", () => {
      this.#updateItemsList();
      this.#updateVisibility();
    });
  }

  #setupButton() {
    const moreBtn = this.shadow.querySelector(".more-btn");
    this.#boundToggle = this.#toggleVisibility.bind(this);
    moreBtn.addEventListener("click", this.#boundToggle);
  }

  #updateItemsList() {
    const slot = this.shadow.querySelector("slot");
    this.#allItems = slot
      .assignedElements()
      .filter((el) => el.tagName === "FAQ-ITEM");

    if (this.#isExpanded) {
      this.#currentVisibleCount = this.#allItems.length;
    } else {
      this.#currentVisibleCount = Math.min(
        this.#currentVisibleCount,
        this.#allItems.length,
      );
    }
  }

  #updateVisibility() {
    const moreBtn = this.shadow.querySelector(".more-btn");

    if (!moreBtn) {
      return;
    }

    const totalItems = this.#allItems.length;
    const canCollapse = totalItems > this.#visibleCount;

    if (!canCollapse) {
      moreBtn.classList.add("hidden");
      this.#isExpanded = true;
      this.#currentVisibleCount = totalItems;
    } else {
      moreBtn.classList.remove("hidden");

      if (this.#isExpanded) {
        this.#currentVisibleCount = totalItems;
      } else {
        this.#currentVisibleCount = Math.max(
          this.#visibleCount,
          Math.min(this.#currentVisibleCount, totalItems),
        );
      }

      moreBtn.textContent = this.#isExpanded ? LESS_TEXT : MORE_TEXT;
    }

    this.#allItems.forEach((item, index) => {
      const shouldShow = this.#isExpanded || index < this.#currentVisibleCount;
      item.classList.toggle("hidden-faq", !shouldShow);
    });
  }

  #toggleVisibility() {
    const totalItems = this.#allItems.length;

    if (this.#isExpanded) {
      this.#isExpanded = false;
      this.#currentVisibleCount = this.#visibleCount;
      this.#updateVisibility();
    } else {
      if (this.#moreItemsCount === "all") {
        this.#isExpanded = true;
        this.#currentVisibleCount = totalItems;
      } else {
        const nextVisible = Math.min(
          this.#currentVisibleCount + this.#moreItemsCount,
          totalItems,
        );
        this.#currentVisibleCount = nextVisible;

        if (nextVisible >= totalItems) {
          this.#isExpanded = true;
        }
      }

      this.#updateVisibility();
    }

    this.dispatchEvent(
      new CustomEvent("faq-toggle", {
        bubbles: true,
        composed: true,
        detail: { expanded: this.#isExpanded },
      }),
    );
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue === newValue) {
      return;
    }

    if (name === "visible") {
      this.#visibleCount = parseInt(newValue, 10) || DEFAULT_VISIBLE_COUNT;
      this.#updateVisibility();
    }

    if (name === "more-items") {
      this.#moreItemsCount =
        newValue === "all"
          ? "all"
          : parseInt(newValue, 10) || DEFAULT_VISIBLE_COUNT;
      this.#updateVisibility();
    }
  }

  connectedCallback() {
    this.#appendTemplateToShadow();
    this.#initializeAttributes();
    this.#setupSlotObserver();
    this.#setupButton();
    this.#updateItemsList();
    this.#updateVisibility();

    this.addEventListener("faq-item-opened", (event) => {
      this.#allItems.forEach((item) => {
        if (item !== event.target && typeof item.close === "function") {
          item.close();
        }
      });
    });
  }

  disconnectedCallback() {
    const moreBtn = this.shadow.querySelector(".more-btn");
    if (moreBtn && this.#boundToggle) {
      moreBtn.removeEventListener("click", this.#boundToggle);
    }
  }
}

window.customElements.define("faq-item", FaqItem);
window.customElements.define("faq-list", FaqList);
