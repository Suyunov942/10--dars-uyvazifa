
let login = prompt('Loginni kiriting');
let parol = prompt('Parolni kiriting');

if (login == 'admin' && parol == '1234') {
    console.log('Tizimga kirdingiz');
} else if (login != 'admin') {
    console.log('Login xato');
} else if (parol != '1234') {
    console.log('Parol xato');
}
