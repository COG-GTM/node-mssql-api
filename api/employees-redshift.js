const express = require('express');
const dataAccess = require('../data-access-redshift');

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const result = await dataAccess.query('SELECT * FROM Employee ORDER BY Id DESC');
        const employees = result.rows;

        res.json(employees);
    } catch (error) {
        console.log(error);
        res.status(500).json(error);
    }
});

module.exports = router;
