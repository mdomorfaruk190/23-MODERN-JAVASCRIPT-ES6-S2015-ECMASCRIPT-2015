const person = {name: 'Jack William', age: 17, job: 'facebooker', gfName: 'Ema Watson', address: 'Kochu Khet', phone: '017456575', friends: ['Tom hancks', 'Tom cruise', 'Tom yarn']}

// const gfName = person.gfName;
// const phone = person.phone;

// variable destructuring
const {phone, gfName, address, salary} = person; //object  destructuring from object

// console.log(gfName, phone, salary, address);
// console.log(gfName, phone, salary, address);

const friends = ['Sakib Khan', 'Arman Khan', 'Aamir Khan', 'Salman Khan', 'Sharukh Khan']

// array destructuring by index
const [chotoFriend, nextFriend, ...restFriends] = friends;
// console.log(chotoFriend, nextFriend, restFriends);

const complexObject = {
    name: 'ABC',
    info:{
        address: 'Kola Bagan',
        leader: 'Tiger Leader',
    }
}

const {leader} = complexObject.info; // ==> const {leader} = {address: 'Kola Bagan', leader: 'Tiger Leader',}
console.log(leader);
