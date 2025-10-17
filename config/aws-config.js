const AWS = require("aws-sdk");
require('dotenv').config({ path: require('path').resolve(process.cwd(), '.env') });
AWS.config.update({
  region: "eu-north-1",
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
});

const s3 = new AWS.S3();
const S3_BUCKET = "samplesetbucket";

module.exports = {s3,S3_BUCKET};
