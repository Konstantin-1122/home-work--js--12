window.onload = function(){


let header = document.getElementById('main-header');
console.log(header);

let section = document.getElementsByClassName('section');
console.log(section);

let divTitle = document.getElementsByTagName('div');
console.log(divTitle);



let list = document.querySelector("ul, li");
console.log(list);

let listEnd = document.querySelector("ul li:last-child")
 console.log(listEnd);

 let thirdLi = document.querySelector("ul li:nth-child(3)");
console.log(thirdLi);


 let item = document.querySelectorAll('ul li');
 console.log(item);
 


 
let [...menu] = document.querySelectorAll('li');
console.log(menu);




let listItems = document.querySelectorAll('ul.nav > li');
console.log(listItems);


let listItem = document.querySelectorAll('li:nth-child(2)');
console.log(listItems);
}
