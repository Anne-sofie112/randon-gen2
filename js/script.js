"use strict";

const quotesList = [
  {
    author: "Socrates",
    quote: "The only true wisdom is in knowing you know nothing.",
  },
  {
    author: "Frank Zappa",
    quote: "So many books, so little time.",
  },
  {
    author: "Mae West",
    quote: "You only live once, but if you do it right, once is enough.",
  },
  {
    author: "Mahatma Gandhi",
    quote: "Be the change that you wish to see in the world.",
  },
  {
    author: "Robert Frost",
    quote: "In three words I can sum up everything I've learned about life: it goes on.",
  },
];

function getRandomQuote() {
  if (quotesList.length === 0) {
    const errorMsg = "No quotes available!!!";
    document.getElementById("quotes").innerHTML = `<p>${errorMsg}</p>`;
    return;
  }
  const randomIndex = Math.floor(Math.random() * quotesList.length);
  return quotesList[randomIndex];
}


function displayRandomQuote() {
  const randomQuote = getRandomQuote();

  if (!randomQuote) return;

  let quoteDetails = `
    <p>${randomQuote.quote}</p>
    <h4>${randomQuote.author}</h4>
  `;

  document.getElementById("quotes").innerHTML = quoteDetails;
}


const displayQuoteBtn = document.getElementById("displayQuoteBtn");
displayQuoteBtn.addEventListener("click", displayRandomQuote);