# AWS Serverless Image Resizer

A cloud-native image processing application built using AWS serverless services. The application securely uploads images to Amazon S3 using pre-signed URLs, automatically resizes them using AWS Lambda, and stores the processed images in a separate S3 bucket. The frontend is hosted on Amazon EC2 and communicates with the backend through Amazon API Gateway.

---

# Project Overview

This project demonstrates an event-driven serverless architecture on Amazon Web Services (AWS). Users can upload an image through a responsive web interface, after which AWS Lambda automatically processes and resizes the image without requiring any dedicated backend server.

The project showcases secure cloud-based file uploads, automatic image processing, and scalable serverless computing using native AWS services.

---

# Features

- Secure image upload using Amazon S3 Pre-Signed URLs
- Automatic image resizing using AWS Lambda
- Event-driven architecture using Amazon S3 Event Notifications
- Separate S3 buckets for original and resized images
- Responsive frontend hosted on Amazon EC2
- Real-time upload progress indicator
- Download resized images directly
- CloudWatch logging and monitoring
- Scalable serverless backend
- Supports multiple image formats

---

# AWS Services Used

| AWS Service | Purpose |
|-------------|----------|
| Amazon EC2 | Hosts the frontend website |
| Amazon S3 | Stores original and resized images |
| AWS Lambda | Generates upload URLs and resizes images |
| Amazon API Gateway | Exposes the REST API |
| Amazon CloudWatch | Monitors Lambda execution and logs |

---

# Architecture

```
                    User
                      │
                      ▼
          Amazon EC2 (Frontend Website)
                      │
                      ▼
            Amazon API Gateway
                      │
                      ▼
             ImageUploadLambda
                      │
                      ▼
      Amazon S3 (Original Images Bucket)
                      │
         S3 Event Notification
                      │
                      ▼
            ImageResizerLambda
                      │
                      ▼
      Amazon S3 (Resized Images Bucket)
                      │
                      ▼
           Display & Download Image
```

---

# Project Structure

```
ImageResizer-AWS
│
├── frontend
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── lambda
│   ├── ImageUploadLambda.py
│   └── ImageResizerLambda.py
│
├── screenshots
│   ├── Api gateway.png
│   ├── EC2 instance.png
│   ├── Lambda.png
│   ├── S3 bucket 1.png
│   ├── S3 bucket 2.png
│   └── ImageResizer_AWS.mp4
│
├── architecture.png
│
├── requirements.txt
├── README.md
├── LICENSE
└── .gitignore
```

---

# Workflow

1. User selects an image from the web application.
2. The frontend requests a pre-signed upload URL from Amazon API Gateway.
3. ImageUploadLambda generates a secure Amazon S3 upload URL.
4. The browser uploads the image directly to the original Amazon S3 bucket.
5. Amazon S3 Event Notification automatically triggers ImageResizerLambda.
6. ImageResizerLambda downloads the image and resizes it using the Pillow library.
7. The resized image is uploaded to the destination Amazon S3 bucket.
8. The frontend periodically checks for the resized image.
9. Once available, the resized image is displayed to the user for download.

---

# Screenshots

## AWS Lambda Functions

![Lambda](screenshots/Lambda.png)

---

## Amazon API Gateway

![API Gateway](screenshots/Api%20gateway.png)

---

## Amazon EC2 Instance

![EC2](screenshots/EC2%20instance.png)

---

## Amazon S3 - Original Images Bucket

![Original Bucket](screenshots/S3%20bucket%201.png)

---

## Amazon S3 - Resized Images Bucket

![Resized Bucket](screenshots/S3%20bucket%202.png)

---

# Demo

A complete demonstration of the project is included below.

```
screenshots/ImageResizer_AWS.mp4
```

Alternatively, the demonstration video can be viewed directly after downloading the repository.

---

# Technologies Used

- Python
- HTML5
- CSS3
- JavaScript
- AWS Lambda
- Amazon S3
- Amazon API Gateway
- Amazon EC2
- Amazon CloudWatch
- Pillow

---

# Installation

## Clone the repository

```bash
git clone https://github.com/JiyaPatel-tech/aws-serverless-image-resizer.git
```

## Navigate to the project

```bash
cd aws-serverless-image-resizer
```

## Install dependencies

```bash
pip install -r requirements.txt
```

---

# AWS Setup

Configure the following AWS resources before running the application:

- Create two Amazon S3 buckets
- Configure ImageUploadLambda
- Configure ImageResizerLambda
- Add Pillow as a Lambda Layer
- Configure Amazon API Gateway
- Configure Amazon S3 Event Notification
- Launch an Amazon EC2 instance
- Deploy the frontend files

---

# Learning Outcomes

This project provided practical experience with:

- Serverless application development
- Event-driven architecture
- Amazon S3 Pre-Signed URLs
- AWS Lambda Layers
- Amazon API Gateway integration
- Amazon S3 Event Notifications
- CloudWatch logging and monitoring
- Secure cloud-based file processing
- Frontend and backend integration on AWS

---

# Future Enhancements

- Batch image uploads
- Custom resize dimensions
- Image compression
- Watermark support
- User authentication
- Upload history
- CloudFront integration
- HTTPS with custom domain
- Image metadata extraction
- Multiple resize presets

---

# Author

**Jiya Patel**

Computer Science Student

**Skills**

- Amazon Web Services (AWS)
- Python
- Cloud Computing
- Serverless Architecture
- Frontend Development

**GitHub**

https://github.com/JiyaPatel-tech

