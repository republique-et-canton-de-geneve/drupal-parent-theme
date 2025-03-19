!function(){let e=document.createElement("template");e.innerHTML=`
  <style>
     .hello-world h1 {
      font-weight: bold;
      font-family: sans-serif;
      color: black;
    }
    .hello-world-name {
      color: #0c6ba8;
    }
  </style>
  <div class="hello-world">
  <h1>Hello <span class="hello-world-name"></span> !</h1> 
  </div>
`;class o extends HTMLElement{static get observedAttributes(){return["name"]}attributeChangedCallback(e,o,l){o!==l&&(this[e]=l)}connectedCallback(){this.shadowRoot.querySelector(".hello-world-name").innerText=this.name}constructor(){super(),this.shadow=this.attachShadow({mode:"open"}),this.shadowRoot.appendChild(e.content.cloneNode(!0)),this.shadowRoot.querySelector(".hello-world-name").innerText="World"}}customElements.define("hello-world",o)}();