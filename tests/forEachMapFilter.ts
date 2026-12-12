const names = ['Ahmed', 'Mohamed', "Sara","May"];

names.forEach(x=> console.log(x));

const newnames = names.map(x=> `Hello: ${x}`);
console.log(newnames);

const filterednames = names.filter(x=> names.length <= 4);

console.log(filterednames);

const products = [
    { id: 1, name: "Laptop", price: 1000 },
    { id: 2, name: "Mouse", price: 200 },
    { id: 3, name: "Keyboard", price: 300 }
];

const productNames = products.map((product) => {
    return product.price*2;
});

console.log(productNames);

const product = products.forEach(product=> {
    console.log(product);
})

const productfilter=products.filter(product=>products.lastIndexOf);
console.log(productfilter);