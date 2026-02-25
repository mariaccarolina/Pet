const imagens = [
  "dog1.jpg",
  "./Image/dog2.jpg",
  "https://p2.trrsf.com/image/fget/cf/1200/1600/middle/images.terra.com/2024/03/07/759717358-pug.jpg",
];

//addEventListiner("evento", uma função)
// () => {}
document.getElementById("btn-galeria").addEventListener("click", () => {
    const galeria = document.getElementById("imagens-galeria");
    galeria.innerHTML = ""; //limpa conteudo anterior

    imagens.forEach((src)=>{
        const img = document.createElement("img");
        img.src = src;
        img.alt = "Foto de um cachorro";
        galeria.appendChild(img);
    })
})

