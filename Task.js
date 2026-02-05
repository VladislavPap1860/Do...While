let counter = 1
do
{
    console.log(counter, "Всем привет!")
    counter++
}
while (counter<=5)
//--------------------------------------------------------------------------
let correct_password ="123456"
let user_input
do
{
    user_input = prompt("Введите пароль:")
    if (user_input != correct_password)
    {
        console.log("Неверно! Попробуй еще.")
    }
}
while (user_input != correct_password)

console.log("Добро пожаловать!");

//--------------------------------------------------------------------------
let user_choice
do
{
    user_choice = prompt
    (
        "Выбери действие:\n" +
        "1 - Показать баланс\n" +
        "2 - Пополнить счет\n" +
        "3 - Перевести средства\n" +
        "0 - Выход"
    )
    switch(user_choice)
    {
        case '1':
            console.log("Твой баланс: 5000 Р")
            break
        case '2':
            console.log("Пополнение счёта...")
            break
        case '3':
            console.log("Переводим...")
            break
        case '0':
            console.log("Выходим...")
            break
        default:
            console.log("Неизвестная команда!");
    }
}
while (user_choice != '0')
console.log("До встречи!")
//--------------------------------------------------------------------------
let answer
do
{
    answer = prompt ("Тебе нравится JS? (да/нет)")
}
while (answer!='да')
console.log("Отлично, бро")
//--------------------------------------------------------------------------
let i = 1;
let sum = 0;

do {
    sum = sum + i; 
    console.log(`Добавили ${i}, сумма = ${sum}`);
    i++;
} while (i <= 5);

console.log(`Итоговая сумма: ${sum}`);
