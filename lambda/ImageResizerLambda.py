import boto3
import os
from PIL import Image

s3 = boto3.client("s3")

DESTINATION_BUCKET = os.environ["DESTINATION_BUCKET"]

def lambda_handler(event, context):

    record = event["Records"][0]

    source_bucket = record["s3"]["bucket"]["name"]
    key = record["s3"]["object"]["key"]

    extension = key.split(".")[-1]
    
    download_path = f"/tmp/input.{extension}"
    upload_path = f"/tmp/output.{extension}"

    s3.download_file(source_bucket, key, download_path)

    image = Image.open(download_path)

    image.thumbnail((800, 800))

    image.save(upload_path, image.format)

    s3.upload_file(upload_path, DESTINATION_BUCKET, key)

    return {
        "statusCode": 200,
        "body": "Image resized successfully"
    }