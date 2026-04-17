const express = require('express')
const DataAccess = require('../data-access')

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const result = await DataAccess.query(`SELECT * FROM [User] ORDER BY Id DESC`);
        const users = result.recordset;

        res.json(users);
    } catch (error) {
        console.log(error)
        res.status(500).json(error);
    }
});

router.get('/:id', async (req, res) => {
    try {
        const result = await DataAccess.query(`SELECT * FROM [User] WHERE Id = @Id`, [
            { name: 'Id', value: req.params.id }
        ]);
        const user = result.recordset.length ? result.recordset[0] : null;

        if (user) {
            res.json(user);
        } else {
            res.status(404).json({
                message: 'Record not found'
            });
        }
    } catch (error) {
        res.status(500).json(error);
    }
});

router.post('/', async (req, res) => {
    try {
        const result = await DataAccess.queryEntity(
            `
                INSERT INTO [User] (FirstName, LastName, Email)
                OUTPUT inserted.*
                VALUES (@FirstName, @LastName, @Email);
            `, req.body
        );
        const user = result.recordset[0];
        res.status(201).json(user);
    } catch (error) {
        res.status(500).json(error);
    }
});

router.put('/:id', async (req, res) => {
    try {
        if (+req.params.id !== req.body.Id) {
            res.status(400).json({
                message: 'Mismatched identity'
            });
            return;
        }

        const result = await DataAccess.query(`SELECT * FROM [User] WHERE Id = @Id`, [
            { name: 'Id', value: req.params.id }
        ]);

        let user = result.recordset.length ? result.recordset[0] : null;
        if (user) {
            await DataAccess.queryEntity(
                `
                    UPDATE [User] SET
                        FirstName = @FirstName,
                        LastName = @LastName,
                        Email = @Email
                    WHERE Id = @Id;
                `, req.body
            );

            user = { ...user, ...req.body };

            res.json(user);
        } else {
            res.status(404).json({
                message: 'Record not found'
            });
        }
    } catch (error) {
        res.status(500).json(error);
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const result = await DataAccess.query(`SELECT * FROM [User] WHERE Id = @Id`, [
            { name: 'Id', value: req.params.id }
        ]);

        let user = result.recordset.length ? result.recordset[0] : null;
        if (user) {
            await DataAccess.query(`DELETE FROM [User] WHERE Id = @Id;`, [
                { name: 'Id', value: req.params.id }
            ]);
            res.json(user);
        } else {
            res.status(404).json({
                message: 'Record not found'
            });
        }
    } catch (error) {
        res.status(500).json(error);
    }
});

module.exports = router;
