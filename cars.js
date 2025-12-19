//[id,name,price,stock]
cars = [
    [1, 'Toyota Camry', 50000, 15],
    [2, 'Honda Accord', 32000, 0],
    [3, 'Ford Mustang', 45000, 5],
    [4, 'Chevrolet Malibu', 28000, 12],
    [5, 'Nissan Altima', 29000, 8],
    [6, 'BMW 3 Series', 50000, 7],
    [7, 'Mercedes-Benz C-Class', 75500, 6]
]

let name=cars.map((a)=>a[1])
console.log(name,'cars name');

let price=cars.filter((a)=>a[2]<50000)
console.log(price,'less than 50000 price of cars');

let find=cars.find((a)=>a[1]=='Ford Mustang')
console.log(find[2],'price of Ford Mustang');

let cost=cars.reduce((a,b)=>a[2]>b[2]?a:b)
console.log(cost[1],'costly car');

let out=cars.find((a)=>a[3]==0)
console.log(out,'out of stock');

let sort=cars.sort((a,b)=>b[3]-a[3])
console.log(sort,'descending order of stock');

let prd=cars.reduce((a,b)=>a[3]>b[3]?a:b)
console.log(prd,'maximum car');

let pur=cars.some((a)=>a[2]==40000)
console.log(pur,'purchased by 40000');

let ran=cars.some((a)=>a[2]>=30000 && a[2]<=50000)
console.log(ran,'range of car 30000 to 50000')

let rng=cars.filter((a)=>a[2]>=30000 && a[2]<=50000)
console.log(rng,'range of car');

let  len=cars.length
console.log(len,'lenght');

let cst=cars.reduce((a,b)=>a[2]<b[2]?a:b)
console.log(cst,'costly car');

let tot=cars.reduce((a,b)=>a+b[2],0)
console.log(tot,'total price');


