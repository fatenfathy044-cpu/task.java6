// -------------------------------- information --------------------------------- 
const data = [
  { 
    name: "ساعة يد", 
    desc: "ساعة أنيقة مناسبة لكل الإطلالات.", 
    img: "images (1).jpeg"
  },
  { 
    name: "حذاء رياضي", 
    desc: "حذاء مريح للرياضة والمشي.", 
    img: "images.jpeg"
  },
 { 
  name: "منتج عناية بالبشرة", 
  desc: "سيروم مرطب وفعّال.", 
  img: "caf65147-32c7-443c-90d5-985029645565-500x500-2O17i78UpNjRUGRT9ReOjXCzmw8YTbZONOMn3eQH.webp"
 }
  
];
// -------------------------------- المطلوب --------------------------------- 
const container = document.getElementById("cards");

// -------------------------------- انشاء 3 div --------------------------------- 
for (let i = 0; i < data.length; i++) {
  const card = document.createElement("div");
  card.setAttribute("class", "card");

  const h2 = document.createElement("h2");
  const nameText = document.createTextNode(data[i].name);
  h2.appendChild(nameText);

  const p = document.createElement("p");
  const descText = document.createTextNode(data[i].desc);
  p.appendChild(descText);

  const img = document.createElement("img");
  img.setAttribute("src", data[i].img);
  img.setAttribute("alt", data[i].name + " image");

  card.appendChild(h2);
  card.appendChild(p);
  card.appendChild(img);

  container.appendChild(card);
}