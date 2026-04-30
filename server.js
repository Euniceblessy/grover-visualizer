const express = require("express");
const cors = require("cors");
const { exec } = require("child_process");

const app = express();
app.use(cors());

const PORT = 3001;

// Grover endpoint
app.get("/grover", (req, res) => {
    const n = req.query.n;
    const target = req.query.target;

    if (!n || !target) {
        return res.status(400).json({ error: "Missing parameters" });
    }

    exec(`python grover.py ${n} ${target}`, { timeout: 5000 }, (error, stdout, stderr) => {

        if (error || !stdout) {
            console.error(stderr);
            return res.status(500).json({ error: "Error running Grover script" });
        }

        try {
            const output = stdout.trim().split(",");
            const result = parseInt(output[0]);
            const probability = parseFloat(output[1]);

            res.json({
                quantum_result: result,
                probability: probability
            });
        } catch (err) {
            res.status(500).json({ error: "Parsing error" });
        }
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});