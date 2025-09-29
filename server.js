const express = require('express'); 
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = 3000;

// Sample data
const userData = { id: 1, name: 'Musa Jama' };

// function to simulate delay
function simulateDelay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

//  Callback 
app.get('/callback', (req, res) => {
    console.log('Callback endpoint called');
    
    setTimeout(() => {
        try {
            res.json({
                message: 'Data fetched using callback',
                data: userData
            });
        } catch (error) {
            res.status(500).json({
                error: 'Callback error',
                message: error.message
            });
        }
    }, 1000);
});

//  Promise 
app.get('/promise', (req, res) => {
    console.log('Promise endpoint called');
    
    new Promise((resolve, reject) => {
        setTimeout(() => {
            try {
                // Simulate potential error
                if (req.query.error) {
                    throw new Error('Simulated promise error');
                }
                resolve(userData);
            } catch (error) {
                reject(error);
            }
        }, 1000);
    })
    .then(data => {
        res.json({
            message: 'Data fetched using promise',
            data: data
        });
    })
    .catch(error => {
        res.status(500).json({
            error: 'Promise error',
            message: error.message
        });
    });
});

//  Async/await 
app.get('/async', async (req, res) => {
    console.log('Async endpoint called');
    
    try {
       
        const data = await new Promise((resolve, reject) => {
            setTimeout(() => {
                try {
                    if (req.query.error) {
                        throw new Error('Simulated async error');
                    }
                    resolve(userData);
                } catch (error) {
                    reject(error);
                }
            }, 1000);
        });

        res.json({
            message: 'Data fetched using async/await',
            data: data
        });
    } catch (error) {
        res.status(500).json({
            error: 'Async/await error',
            message: error.message
        });
    }
});

//  File reading 
app.get('/file', async (req, res) => {
    console.log('File endpoint called');
    
    try {
        const filePath = path.join(__dirname, 'data.txt');
        
        
        const data = await fs.readFile(filePath, 'utf8');
        
        res.json({
            message: 'File read successfully',
            data: data,
            fileSize: data.length
        });
    } catch (error) {
        if (error.code === 'ENOENT') {
            // Create the file if it doesn't exist
            try {
                await fs.writeFile(path.join(__dirname, 'data.txt'), 'This is sample file content for Lab 2 demonstration.');
                const data = await fs.readFile(path.join(__dirname, 'data.txt'), 'utf8');
                
                res.json({
                    message: 'File created and read successfully',
                    data: data,
                    fileSize: data.length
                });
            } catch (writeError) {
                res.status(500).json({
                    error: 'File creation error',
                    message: writeError.message
                });
            }
        } else {
            res.status(500).json({
                error: 'File read error',
                message: error.message
            });
        }
    }
});

//  Chained operations  
app.get('/chain', async (req, res) => {
    console.log('Chain endpoint called');
    
    try {
        const steps = [];
        
        
        await simulateDelay(800);
        steps.push('Login complete');
        console.log('Login complete');
        
        
        await simulateDelay(1000);
        steps.push('Fetched user data');
        console.log('Fetched user data');
        
        
        await simulateDelay(600);
        steps.push('Rendered UI');
        console.log('Rendered UI');
        
        
        res.json({
            steps
        });
    } catch (error) {
        res.status(500).json({
            error: 'Chain operation error',
            message: error.message
        });
    }
});

// server
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
