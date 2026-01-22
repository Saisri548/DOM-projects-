const img=document.getElementById("Images")

const p=document.getElementById("prev")
const n=document.getElementById("next")
let ImageArray=[
    "https://wallpapercave.com/wp/wp7197600.png",
    "https://wallpapercave.com/wp/wp1937304.png",
    "https://s3.amazonaws.com/media.thecrimson.com/photos/2018/02/12/230029_1327878.jpg",
    "https://metadata-static.plex.tv/b/gracenote/beadacfca65d320eaa17448c33675bbf.jpg",
    "https://images6.alphacoders.com/737/737547.png",
    "https://www.xtrafondos.com/wallpapers/resoluciones/23/anya-de-spy-x-family_2560x1440_11850.jpg",
    "https://wallpaperaccess.com/full/1097491.jpg"
]
let index=0
n.addEventListener("click",()=>{
    index=(index+1)%ImageArray.length
    img.src=ImageArray[index]

  })
p.addEventListener("click",()=>{
    index=(index-1+ImageArray.length)%ImageArray.length
    img.src=ImageArray[index]
}) 