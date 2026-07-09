let count = 0
function getData() {
    console.log('calling api', count++)
}

const debounce = function (fn, d) {
    let timer;
    return function () {
        let context = this,
            args = arguments;
        clearTimeout(timer);
        timer = setTimeout(() => {
            fn.apply(context, arguments)
        }, d)
    }
}

export const betterFunction = debounce(getData, 300)