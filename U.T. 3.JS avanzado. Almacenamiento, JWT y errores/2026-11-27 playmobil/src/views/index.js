import { decodeToken } from "../lib/decode-token.lib.js";

showUser();

function showUser() {
    const token = window.localStorage.getItem('token-playmobil');
    const decodedToken = decodeToken(token);
    const tDivUser = document.querySelector('#tDivUser');
    tDivUser.textContent = `${decodedToken.firstname} ${decodedToken.lastname}`;

    document.querySelector('#tButLogin').textContent = 'Cerrar sesión'
}
