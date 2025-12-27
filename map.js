const arr = [1, 2, 3, 4, 5]

const data = arr.map((ele) => {
    return ele * 2
})

// console.log(data)

Array.prototype.myMap = function (cb) {
    let res = [];

    for (let i = 0; i < this.length; i++) {
        res.push(cb(this[i], i, this)); // element, index, array
    }
    return res;

}

const res = arr.myMap(ele => ele * 3)
console.log(res)