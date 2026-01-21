const injected_area = document.getElementById("INJECTED-AREA")
if (injected_area){
    console.log("INJECT AREA EXISTS")
} else{
    console.log("OOPS!")
}

const navegation_bar = document.createElement('nav')

const back_button_link = document.createElement('a')
back_button_link.setAttribute('href', '../index.html')


const back_button = document.createElement('button')
back_button.innerText = "Home"
back_button_link.appendChild(back_button)


injected_area.appendChild(back_button_link)