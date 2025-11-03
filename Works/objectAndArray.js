const user={
    name:`Murali`,
    age:29,
    role:`Developer`,
    address:{
        street:`123 Main St`,
        city:`Chennai`,
    },
    hobbies:[`Reading`,`Traveling`,`Coding`]
};
//console.log(user.hobbies.length); // Accessing name property
//console.log(user.address.city); // Accessing city property
user.age=30; // Modifying age property
user.address.street=`456 Elm St`; // Modifying street property
user.hobbies.push(`Gaming`); // Adding a new hobby
//console.log(user);  // Displaying the updated user object     


//Array
// let arr=[`murali`,`undefined`,`kumar`,`hello`,`world`,`javascript`,`nodejs`,`reactjs`,`angular`,`vuejs`]
// let val= arr.map((val)=>{
//     //console.log(val.length);
// });

// let removed=arr.splice(1,5,"singam",'surya')
// //console.log(removed);

let arr=[10,20,30,40,50,60,70,80,90];

// let val=arr.map((val,ind,arr)=>{
//     //console.log(val,ind,arr);
//     arr[ind]=val*val;
//     return val+10;
// });
// let val=arr.filter((val,ind,arr)=>{
//     return val>50;
// });  
// console.log(val);

// let sum=arr.reduce((sum,cur,ind,arr)=>{
//     return sum+cur;
// });
// console.log(sum);



//Object destructuring and spread operator------->

// let user1={
//     ename:`Murali`,
//     age:29 
// };
// let {age}=user1; // Destructuring

// console.log(age);


let user1={
    ename:`Murali`,
    age:29, 
    role:`Developer`,
    hobbies:[`Reading`,`Traveling`,`Coding`],  
};
let {ename,...rest}=user1; // Destructuring with rest operator
console.log(ename);
console.log(rest);