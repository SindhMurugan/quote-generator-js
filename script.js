import {quotes} from './data.js'

const quote_generator_btn = document.getElementById("quote_generator_btn")
const quote_block = document.getElementById("quotes-block")
const quote_author = document.getElementById("author")

quote_generator_btn.addEventListener("click" , function(){
    const len = quotes.length
   const random_choice = Math.floor(Math.random() * len)
   const {quote , author} = quotes[random_choice]
   quote_block.textContent =  quote
   quote_author.textContent =  author
//    author.textContent = author
   
})