function changephoto(cat: string) {

  const photo1 = document.getElementById("1") as HTMLImageElement | null;
  const photo2 = document.getElementById("2") as HTMLImageElement | null;


  if (!photo1 || !photo2) return;

  if (cat === "face") {
    // photo1.src = "../images/f1.webp";
    // photo2.src = "../images/f2.webp";
    photo2.setAttribute("src", "./assets/images/f2.webp");
photo1.setAttribute("src", "./assets/images/f1.webp");
  } else if (cat === "body") {
   
        photo2.setAttribute("src", "./assets/images/b1.webp");
photo1.setAttribute("src", "./assets/images/b2.webp");
  } else if (cat === "hair") {
  
         photo2.setAttribute("src", "./assets/images/h1.webp");
photo1.setAttribute("src", "./assets/images/h2.jfif");
  }
}
