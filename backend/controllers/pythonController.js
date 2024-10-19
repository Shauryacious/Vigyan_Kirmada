const { exec } = require('child_process');

// Method to run the Python script
exports.runPythonScript = (req, res) => {
    // Adjust the path to your Python script as necessary
    console.log("running the scripts");
    const pythonScriptPath = 'controllers/Python/detect_yolo.py'; 
    const imagepath="controllers/Python/chair.png";

    exec(`python ${pythonScriptPath} ${imagepath} `, (error, stdout, stderr) => {
        if (error) {
            console.error(`Error: ${stderr}`);
            return res.status(500).json({ status: 'fail', message: 'Python script execution failed' });
        }

        // Assuming the script returns JSON output, parse it
        try {
            const result = JSON.parse(stdout);
            return res.status(200).json({
                status: 'success',
                data: result,
            });
        } catch (jsonError) {
            console.error('JSON Parse Error:', jsonError);
            return res.status(500).json({ status: 'fail', message: 'Failed to parse the result' });
        }
    });
};
