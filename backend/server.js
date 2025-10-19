const express = require('express');
const { exec } = require('child_process');
const path = require('path');
const app = express();

const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

app.post('/ask', (req, res) => {
    const question = req.body.question;
    const command = `python3 backend/t5_infer.py "${question.replace(/"/g, '\\"')}"`;

    exec(command, (error, stdout, stderr) => {
        if (error) {
            console.error(`Error: ${error.message}`);
            return res.status(500).json({ answer: 'Error generating answer.' });
        }
        if (stderr) console.error(`stderr: ${stderr}`);
        return res.json({ answer: stdout.trim() });
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
