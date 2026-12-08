/*********************************** 
     Quote Array
***********************************/

let quotes = [
    {
        quote:'Be the change that you wish to see in the world', source: 'Mahatma Gandhi', citation: 'Indian Opinion' ,year: 1913
    },
    {
        quote:'I have not failed. Ive just found 10,000 ways that wont work.', source: 'Thomas A. Edison', citation: '' ,year: 1910
    },
    {
        quote:'It is never too late to be what you might have been', source: 'George Eliot' ,citation: 'Unknown' ,year: 'unknown'
    },
    {
        quote:'Everything you can imagine is real', source: 'Pablo Picasso', citation: 'Unknown' ,year: 1933
    },
    {
        quote:'Do what you can, with what you have, where you are.', source: 'Theodore Roosevelt', citation: 'Unknown' ,year: 1904 
    },
    {
        quote:'Successs is not final, failure is not fatal: it is the courage to continue that counts.', source: 'Winston S. Churchill', citation: 'Unknown' ,year: 1942
    },
    {
        quote:'It is no use going back to yesterday, because I was a different person then.', source: 'Lewis Carroll', citation: 'Unknown' ,year: 1856
    },
];

/*********************************** 
     getRandomQuote Function
***********************************/

function getRandomQuote () {
    let randomNum = Math.floor (Math.random()*quotes.length);
    let randomQuote = quotes[randomNum];
    return randomQuote;
}

/*********************************** 
     printQuote Function
***********************************/

function printQuote (){
    let randomQuote = getRandomQuote();
    let quoteBox = document.getElementById("quote-box");
    let html = `<p class="quote"> ${randomQuote.quote}</p>
                <p class="source"> ${randomQuote.source}</p>
                <span class="citation"> ${randomQuote.citation}</span>
                `;
    if(randomQuote.year != 'unknown'){
        html += `<span class="year"> ${randomQuote.year}</span>`;
    }
    html += `</p>`;
    quoteBox.innerHTML = html;
    return document.body.style.backgroundColor=getColor();
}

// Create random Color background on each click

    function getColor(){
        let r= Math.floor(Math.random()*256);
        let g= Math.floor(Math.random()*256);
        let b= Math.floor(Math.random()*256);

        let rgbColor = `rgb(${r}, ${g}, ${b})`
        return (rgbColor);
    }

// Creat automatic timer for every 5 secs

    let timer = setInterval(printQuote, 5000);

document.getElementById('load-quote').addEventListener("click", printQuote, false)