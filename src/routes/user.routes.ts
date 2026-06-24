import { Request, Response, Router } from "express";

const routes = Router();

routes.get('/profile', (req: Request, res: Response) => {
    
    const perfil = {
        name: "Alan Pereira",
        email: "alanper747@gmail.com",
        telefone: "42991556137",
        address: "Rua João Ferreira Neves, 203",
        city: "Goioxim",
        state: "PR",
        role: "vendor",
        createdAt: "2026-06-23"
    }

    res.send(perfil);
});

export default routes;