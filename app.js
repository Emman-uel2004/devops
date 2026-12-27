const express = require("express");
const dotenv = require('dotenv');

const env_value = process.argv[2] || 'develepment';
dotenv.config({path: `.env.${env_value}` });

const app = express();

const PORT = process.env.PORT;
const APP=process.env.APP;

function log(message) {
	const time =new Date().toISOString();
	console.log(`[${time}] [${env_value}] ${message}`);
}

app.get('/', (req,res) => {
	res.send("hello express from " +APP);
	log('application called');
});
app.get('/health', (req,res) => {
	res.status(200).json({status: 'UP' });
	log('health check called');
});
app.listen(PORT, () => {
	log('server is running on port' +PORT);
});
