const display = document.getElementById('result');

    // Добавление символа
    function appendValue(value) {
        display.value += value;
    }

    // Полная очистка
    function clearScreen() {
        display.value = '';
    }

    // Вычисление результата
    function calculate() {
        try {
            const result = eval(display.value);
            
            if (result === undefined || result === Infinity) {
                display.value = "Ошибка";
            } else {
                display.value = result;
            }
        } catch (error) {
            display.value = "Ошибка";
        }
    }