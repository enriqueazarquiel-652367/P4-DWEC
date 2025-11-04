fetch("./data/heros.json") //pide el JSON al navegador
  .then((response) => { //cuando llega la respuesta
    return response.json(); //la convierte a JSON
  })
  .then((jsondata) => procesarJSON(jsondata)) //llama a la función que procesa el JSON
  .catch((e) => {
    console.log(e); //pilla el error si hay algo que falla
  });

function procesarJSON(jsondata) {
  let plantilla = document.getElementById("plantilla"); //cogemos la plantilla del HTML
  let contenedor = plantilla.parentNode; //cogemos el contenedor de la plantilla
  contenedor.removeChild(plantilla); // Quitamos la plantilla del HTML para que no se vea vacía

  const heroes = jsondata.data.results; //accedemos al array de los heroeas del json

  heroes.forEach((heroe) => { //por cada hero del array heroes
    let clon = plantilla.cloneNode(true); //hace una copia de la plantilla
    clon.removeAttribute("id"); //le quita el id de la plantilla para que no se duplique

    // Imagen
    let img = clon.querySelector("img"); //de la copia de la plantilla, coge la imagen
    img.src = `${heroe.thumbnail.path}.${heroe.thumbnail.extension}`; //le pone la ruta de la imagen
    img.alt = heroe.name; //y de alt el nombre del héroe

    // Nombre
    let titulo = clon.querySelector(".card-title"); //de la copia de la plantilla, coge el título
    titulo.textContent = heroe.name; //le pone el nombre del héroe

    // Descripción
    let descripcion = clon.querySelector(".card-text"); //de la copia de la plantilla, coge la descripción
    descripcion.textContent =
      heroe.description || "No hay descripción disponible."; //le pone la descripción del héroe o un texto por defecto

    // Lista de cómics (máximo 3)
    let lista = clon.querySelector(".list-group");
    lista.innerHTML = ""; // limpiamos lo que tenía
    let comics = heroe.comics.items.slice(0, 3); // mostramos solo 3
    if (comics.length === 0) {
      let li = document.createElement("li");
      li.classList.add("list-group-item");
      li.textContent = "No hay cómics registrados"; //si no hay cómics
      lista.appendChild(li);
    } else {
      comics.forEach((comic) => { //por cada cómic del array de cómics crea un elemento de lista
        let li = document.createElement("li");
        li.classList.add("list-group-item");
        li.textContent = comic.name;
        lista.appendChild(li);
      });
    }

    contenedor.appendChild(clon); //añade la copia de la plantilla al contenedor del HTML
  });

  // Crear enlace para descargar el HTML generado
  const a = document.createElement("a");
  const archivo = new Blob(
    [
      `
      <!doctype html>
      <html lang="en">
      ` +
        document.head.outerHTML +
        `
      ` +
        document.body.outerHTML +
        `
      </html>`,
    ],
    { type: "text/html" }
  );
  const url = URL.createObjectURL(archivo);
  a.href = url;
  a.download = "marvel_heroes.html";
  a.innerHTML = "Descargar HTML generado";
  a.classList.add("btn", "btn-primary", "m-3");
  document.getElementsByTagName("footer")[0].appendChild(a);
}