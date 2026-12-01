import { expect, it, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import { app } from '../app.js';
import { sequelize } from '../database.js';
import { Produto } from '../models/Produto.js'

beforeAll(async () => {
    await sequelize.sync()
})

afterAll(async () => {
    await Produto.destroy({
        where: { codigo: 'TESTE-CAD-001' }
    })
    await sequelize.close()
})

it('POST /produtos retorna 400 quando o estoque é negativo', async function () {
    // Arrange
    const produto = {
        nome: 'Rolamento',
        codigo: 'ROL-001',
        estoque: -1,
        estoqueMinimo: 0
    };

    // Act
    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Informe um estoque inteiro maior ou igual a zero.'
    );
});

it('POST /produtos retorna 400 quando o nome está vazio', async function () {
    const produto = {
        nome: '',
        codigo: 'ROL-001',
        estoque: 100,
        estoqueMinimo: 0
    };

    const resposta = await request(app)
        .post('/produtos')
        .send(produto);

    // Assert
    expect(resposta.status).toBe(400);
    expect(resposta.body.mensagem).toBe(
        'Informe nome e código com até 255 caracteres.'
    );
})


it('grava um produto no banco', async () => {
    await sequelize.sync()

    const produto = {
        nome: 'Rolamento',
        codigo: 'TESTE-CAD-001',
        estoque: 10,
        estoqueMinimo: 0
    };

    const resposta = await request(app).post('/produtos').send(produto)

    const salvo = await Produto.findByPk(resposta.body.id)

    expect(salvo).not.toBeNull();
    expect(salvo.codigo).toBe(produto.codigo)
    expect(salvo.estoque).toBe(produto.estoque)
})