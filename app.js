//1
const now = new Date();
console.log(now);
console.log(now.getFullYear());
console.log(now.getMonth() + 1);
console.log(now.getDate());
console.log(now.getDay());
console.log(now.getHours());
console.log(now.getMinutes());
console.log(now.getSeconds());
//2
const past = new Date(2022, 0, 15);
console.log(past);
//3
const currentTime = new Date();
console.log(currentTime.toLocaleDateString());
console.log(currentTime.toLocaleTimeString());
console.log(currentTime.toLocaleString());
//4
const date = new Date().getMonth();
if (date === 5 || date === 6 || date === 7) {
    console.log('ზაფხულის თვეებია')
}else {console.log('არ არის ზაფხულის თვეები')}

//5
const rightnow = new Date();
document.write(rightnow.toString());
//6
setTimeout (() => {
    console.log('ეს გამოჩნდება 3 წამის შემდეგ')
}, 3000);
//7
const fivesec = setInterval(() => {
    console.log(`${rightnow}`)
}, 1000);
//8
setTimeout(() => {
    clearInterval(fivesec);
    console.log('აღარ განმეორდება')
}, 5000);
//9
const user = prompt('შეიყვანეთ რამდენ წამში გამოჩნდეს თქვენი შეყვანილი ტექსტი:');
const wait = setTimeout(() => {
    console.log(`${user} წამი გავიდა`)
}, user * 1000);
//10
const now2 = new Date();
const newyear = now2.getFullYear()+1;
const Newyear = new Date(`January 1, ${newyear} 00:00:00`);
const diff = Newyear - now2;
const leftDays = Math.floor(diff / (1000 * 60 * 60 * 24));
document.write(`<br> ახალ წლამდე დარჩა ${leftDays} დღე`);