import { closeSpinner, openSpinner } from "../lib/spinner.lib.js";
import { AuthService } from "../services/auth-service.js";

if (window.localStorage.getItem('token-playmobil')) {
    window.localStorage.removeItem('token-playmobil');
}

const tFrm = document.querySelector('#tFrmLogin');

tFrm.addEventListener('submit', async e => {
    // Comprobamos la contraseña y si no es correcta no hacemos el submit
    e.preventDefault();
    const username = document.querySelector('#tTxtUsername').value;
    const password = document.querySelector('#tPwdPassword').value;

    try {
        openSpinner();
        const service = new AuthService()
        const token = await service.validateUser(username, password);
        window.localStorage.setItem('token-playmobil', token);
        window.location = './index.html';
    } catch (error) {
        alert('Hay un problema con el login: ' + error.message);
    } finally {
        closeSpinner();
    }
});
