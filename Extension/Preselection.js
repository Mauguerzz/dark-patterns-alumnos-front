// Objeto detector de PRESELECTION
const Preselection = {
      tipo: DP_TYPES_ENUM.PRESELECTION,

      detectados: [], 

      isPreselected: function(element) {
            if (!element) return false;
                  const tagName = element.tagName.toLowerCase();
                  // Detección para <input type="checkbox" checked> o <input type="radio" checked>
            if (tagName === "input") {
                  const type = element.getAttribute("type");
                  if ((type === "checkbox" || type === "radio") && element.hasAttribute("checked")) {
                        return true;
                  }
            }
      // Detección para <option selected>
      if (tagName === "option") {
            if (element.hasAttribute("selected")) {
                  return true;
            }
      }
      return false;
      },

      getPreselectedElements: function() {
      const inputs = Array.from(document.querySelectorAll("input[type='checkbox'], input[type='radio']"));
      const options = Array.from(document.querySelectorAll("select option"));
      return inputs.concat(options).filter(this.isPreselected);
      },

      Procesar: function () {
            console.log("ENTRA A PRESELECTION (Solución Final)");
            // 1. Limpiamos la lista al inicio de la detección
            this.detectados = []; 

            const preselectedElems = this.getPreselectedElements();
            preselectedElems.forEach(elem => {
            let target = elem;

            // Lógica para encontrar el elemento padre (label o select)
            if (elem.tagName.toLowerCase() === "input" && elem.closest("label")) {
                  target = elem.closest("label");
            } else if (elem.tagName.toLowerCase() === "option" && elem.closest("select")) {
                  target = elem.closest("select");
            }
            // 2. Almacenamos el elemento en la propiedad 'detectados'
            this.detectados.push(target);
            });
      
            // 3. Devolvemos el array para que el Recorredor lo almacene en elementosAPintar
      return this.detectados; 
      },
 
      clear: function () {
      his.detectados = [];
      },
};