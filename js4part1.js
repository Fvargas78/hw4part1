
$(function () {

    // Part 1A - For Loop

    let sum_1a = 0;
    let product_1a = 1;

    for (let number = 5; number <= 21; number += 4) {
        sum_1a += number;
        product_1a *= number;
    }

    document.getElementById("result1").textContent = product_1a;
    document.getElementById("result2").textContent = sum_1a;


    // Part 1B - While Loop

    let sum_1b = 0;
    let product_1b = 1;
    let number = 3;

    while (number <= 21) {
        sum_1b += number;
        product_1b *= number;

        number += 3;
    }

    document.getElementById("result3").textContent = product_1b;
    document.getElementById("result4").textContent = sum_1b;


    // Draggable Result

    $("#draggable").draggable();

});
