const http = require('http');
const url = require('url');
const querystring = require('querystring');

const PORT = 5000;

const server = http.createServer((req, res) => {

    const getCurrentTime = () => new Date().toLocaleTimeString();


    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;


    res.setHeader('Content-Type', 'text/html');


    if (pathname === '/' && req.method === 'GET') {

        res.end(`
            <html>
            <body style="text-align:center; font-family:Arial; background-color:#f4f4f4; padding:20px;">
                <h1 style="color:#333;">Student Feedback Page</h1>
                <p><i>Server Time: ${getCurrentTime()}</i></p>
                
                <form method="POST" action="/" style="background:white; padding:20px; border:1px solid #ccc; display:inline-block; text-align:left;">
                    <div style="margin-bottom:10px;">
                        <label><b>Name:</b></label><br>
                        <input type="text" name="name" required style="width:200px; padding:5px;">
                    </div>
                    <div style="margin-bottom:10px;">
                        <label><b>Feedback:</b></label><br>
                        <textarea name="feedback" required style="width:200px; height:60px; padding:5px;"></textarea>
                    </div>
                    <div style="margin-bottom:15px;">
                        <label><b>Rating (1-5):</b></label><br>
                        <input type="number" name="rating" min="1" max="5" required style="width:200px; padding:5px;">
                    </div>
                    <button type="submit" style="background:blue; color:white; padding:8px 15px; border:none; cursor:pointer;">Submit Feedback</button>
                </form>
                
            </body>
            </html>
        `);
    }
    else if (pathname === '/' && req.method === 'POST') {
        // 2. POST Request - Handle Form Submission
        let body = '';

        // Capture data stream
        req.on('data', chunk => {
            body += chunk.toString();
        });

        // When data stream ends
        req.on('end', () => {
            // Parse data using querystring module
            const formData = querystring.parse(body);

            res.end(`
                <html>
                <body style="text-align:center; font-family:Arial; padding:20px;">
                    <h1 style="color:green;">Feedback submitted successfully (POST Request)</h1>
                    <p><i>Server Time: ${getCurrentTime()}</i></p>
                    
                    <div style="background:#e9f7ef; padding:15px; border:1px solid #28a745; display:inline-block; text-align:left; min-width:250px;">
                        <p><b>Name:</b> ${formData.name}</p>
                        <p><b>Feedback Message:</b> ${formData.feedback}</p>
                        <p><b>Rating:</b> ${formData.rating} / 5</p>
                    </div>
                    
                    <br><br>
                    <a href="/" style="text-decoration:none; color:blue;">Go Back to Form</a>
                </body>
                </html>
            `);
        });
    }
    else {

        res.statusCode = 404;
        res.end(`
            <html>
            <body style="text-align:center; font-family:Arial; padding:50px;">
                <h1 style="color:red;">404 Page Not Found</h1>
                <p>The page you requested was not found on this server.</p>
                <p><i>Server Time: ${getCurrentTime()}</i></p>
                <a href="/" style="text-decoration:none; color:blue;">Return to Homepage</a>
            </body>
            </html>
        `);
    }
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
});
