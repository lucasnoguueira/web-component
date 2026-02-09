const footerSheet = new CSSStyleSheet();

footerSheet.replaceSync(`
  <style>
    .container {
        margin: 0 var(--spacing-108);
        @media (max-width: 767px) {
            margin: 0 var(--spacing-16);
        }
    }

    .lp-footer {
      padding: var(--spacing-56) 0;
      background-color: var(--color-text-primary);

      & .footer-content {
        font-family: var(--font-family-regular, Arial, sans-serif);
        color: var(--color-light-gray);
        font-size: var(--font-size-14, 14px);
        line-height: 2rem;
        margin: 0 var(--spacing-108);
        @media (max-width: 767px) {
            margin: 0 var(--spacing-16);
        }

        & .lp-footer__legal {
          display: flex;
          justify-content: space-between;

          @media (max-width: 767px) {
            flex-direction: column;
            gap: var(--spacing-32);
          }

          & .lp-footer__legal-links {
            display: flex;
            width: 100%;
            gap: var(--spacing-24);
            justify-content: flex-end;
            align-items: flex-end;
            flex: 1;

            @media (max-width: 767px) {
              justify-content: flex-start;
              align-items: center;
            }
          }

          & .lp-footer__legal-link {
            color: #fff;
            text-decoration: underline;
            transition: opacity 0.2s ease;

            &:hover {
              opacity: 0.8;
            }
          }
        }
      }
    }
  </style>
`);

class GlobalFooter extends HTMLElement {
  static get templateFooter() {
    const footer = document.createElement("template");

    footer.innerHTML = `
      <footer class="lp-footer">
        <div class="footer-content container">
          <div class="lp-footer__legal">
            <div>
              <p class="lp-footer__legal-infos">
                © <span id="footerYear"></span> My Company Inc.
              </p>
              <p>
                123 Main Street, Suite 100 - City, State 12345
              </p>
            </div>
            <div class="lp-footer__legal-links">
              <a
                href="#"
                class="lp-footer__legal-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                Política de Privacidade
              </a>
              <a
                href="#"
                class="lp-footer__legal-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                Segurança
              </a>
              <a
                href="#"
                class="lp-footer__legal-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                Termos de Uso
              </a>
            </div>
          </div>
        </div>
      </footer>
    `;
    return footer;
  }

  constructor() {
    super();
    this.shadow = this.attachShadow({ mode: "open" });
  }

  #appendTemplateToShadow() {
    const footer = GlobalFooter.templateFooter.content;
    this.shadow.adoptedStyleSheets = [footerSheet];
    this.shadow.appendChild(footer.cloneNode(true));
  }

  #setFooterYear() {
    let dayFull = new Date();
    let year = dayFull.getFullYear();
    let yearFooter = this.shadow.getElementById("footerYear");

    if (yearFooter) {
      yearFooter.textContent = year;
    }
  }

  connectedCallback() {
    this.#appendTemplateToShadow();
    this.#setFooterYear();
  }
}

window.customElements.define("global-footer", GlobalFooter);
