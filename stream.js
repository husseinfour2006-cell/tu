const axios = require('axios');

exports.handler = async (event, context) => {
    // Endpoint Configuration
    const targetUrl = "https://planetary.lovetier.bz/beINAR/tracks-v1a1/mono.m3u8?token=YmVJTkFscFsfG5vX2NoZWNrlwfDE3NzQ5OTQ0%3D.354f0c7b70f76e7b66a984c77162f83de26012fe319c478f274356432b61bdae";

    try {
        const response = await axios.get(targetUrl, {
            headers: {
                // Client Emulation Headers
                'User-Agent': 'Mozilla/5.0 (Linux; Android 12; Infinix X6517)',
                'Referer': 'https://lovetier.bz/',
                'Origin': 'https://lovetier.bz',
                'Accept': '*/*'
            },
            responseType: 'arraybuffer'
        });

        return {
            statusCode: 200,
            headers: {
                "Content-Type": "application/vnd.apple.mpegurl",
                "Access-Control-Allow-Origin": "*"
            },
            body: Buffer.from(response.data).toString('base64'),
            isBase64Encoded: true
        };
    } catch (error) {
        return { 
            statusCode: 500, 
            body: JSON.stringify({ message: "Internal Server Error" }) 
        };
    }
};
