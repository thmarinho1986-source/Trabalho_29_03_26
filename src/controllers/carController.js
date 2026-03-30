const carRepository = require('../repositories/carRepository');

// Listar carros
async function fetchAllCars(req, res) {
    try {
        const cars = await carRepository.getAllCars();
        res.json(cars);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// Buscar carro por ID
async function fetchCarById(req, res) {
    try {
        const car = await carRepository.getCarById(req.params.id);
        if (!car) return res.status(404).json({ message: 'Carro não encontrado' });
        res.json(car);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// Criar novo carro
async function addNewCar(req, res) {
    try {
        const car = await carRepository.createCar(req.body);
        res.status(201).json(car);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// Atualizar carro existente
async function modifyCar(req, res) {
    try {
        const car = await carRepository.updateCar(req.params.id, req.body);
        if (!car) return res.status(404).json({ message: 'Carro não encontrado' });
        res.json(car);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// Deletar carro
async function removeCar(req, res) {
    try {
        const result = await carRepository.deleteCar(req.params.id);
        if (!result) return res.status(404).json({ message: 'Carro não encontrado' });
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

module.exports = { fetchAllCars, fetchCarById, addNewCar, modifyCar, removeCar };