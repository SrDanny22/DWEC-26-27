import { PlaymobilService } from "../services/playmobil-service.js";

await setUp();

async function setUp() {
    const token = window.localStorage.getItem('token-playmobil');

    const params = new URLSearchParams(window.location.search);
    const serieUuid = params.get('serie');

    const service = new PlaymobilService();
    const boxes = await service.getBoxesBySerie(token, serieUuid);
}