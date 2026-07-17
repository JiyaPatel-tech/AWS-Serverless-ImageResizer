import boto3
import json
import uuid
import os

s3 = boto3.client("s3")

BUCKET = os.environ["BUCKET_NAME"]

def lambda_handler(event, context):

    extension = "jpg"

    params = event.get("queryStringParameters")

    if params and "filename" in params:
        filename = params["filename"]

        if "." in filename:
            extension = filename.split(".")[-1].lower()

    key = f"uploads/{uuid.uuid4()}.{extension}"

    upload_url = s3.generate_presigned_url(
        ClientMethod="put_object",
        Params={
            "Bucket": BUCKET,
            "Key": key
        },
        ExpiresIn=300
    )

    return {
        "statusCode": 200,
        "headers": {
            "Access-Control-Allow-Origin": "*"
        },
        "body": json.dumps({
            "uploadUrl": upload_url,
            "imageName": key,
            "resizedImageUrl": f"https://jiya-resized-images.s3.ap-south-1.amazonaws.com/{key}"
        })
    }