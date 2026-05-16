class Carta {
  code;
  value;
  suit;
  image;

  constructor(code, value, suit, image) {
    this.code = code;
    this.value = value;
    this.suit = suit;
    this.image = image;
  }

  toJsonString() {
    return JSON.stringify({code:this.code, value:this.value, suit:this.suit, image:this.image});
  }

  static createFromJsonString(json) {
    let obj = JSON.parse(json);
    return new Carta(obj.code, obj.value, obj.suit, obj.image);
  }
    createHtmlElement() {
        let div = document.createElement("div");
        div.className = "card"
        let img = document.createElement("img");
        img.className = "card-img-top";
        img.src = this.image;
        img.alt = this.value + " de "+ this.suit;
        div.appendChild(img);
        let cardBody = document.createElement("div");
        cardBody.className = "card-body";
        let cardTitle = document.createElement("h5");
        cardTitle.className = "card-title";
        cardTitle.textContent = this.value + " de "+ this.suit;
        cardBody.appendChild(cardTitle);
        div.appendChild(cardBody);
        img.addEventListener("click", () => {
            window.location.href = img.src
        })
        let button = document.createElement("button")
        button.className = ("btn")
        button.addEventListener("click", ()=>{
            const cartaJson = this.toJsonString()
            localStorage.setItem(`carta_${this.code}`, cartaJson)
            alert("Carta guardada en el localStorage")
        })
        cardBody.appendChild(button)
        button.textContent = "Guardar"  
        return div;
    }

}
