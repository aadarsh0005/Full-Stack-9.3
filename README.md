# Full Stack Deployment on AWS with Load Balancer

This project demonstrates deploying a **React frontend** and **Node.js backend** to AWS EC2 with an **Application Load Balancer (ALB)**.

---

# ✅ Components
- React Frontend → Deployed on EC2 / S3 + CloudFront
- Node.js Backend → Deployed on multiple EC2 instances
- AWS ALB → Distributes traffic across backend instances
- Security Groups + VPC setup
- Optional: Route 53 domain routing

---

# 🚀 Steps to Deploy

## 1️⃣ Backend Deployment (Node.js)
1. Launch **two EC2 instances**
2. Install Node.js
3. Clone this project or upload backend folder
4. Run:
```
npm install
npm start
```
5. Confirm backend is running on port **5000**
6. Ensure EC2 security group allows inbound HTTP port 5000

---

## 2️⃣ Create Application Load Balancer
- Target group → Add both backend EC2 instances (port 5000)
- Health checks → `/api`
- ALB listener → Port 80 → Forward to target group

Test:
```
http://<ALB-DNS>/api
```

---

## 3️⃣ Frontend Deployment (React)
1. Update `.env`:
```
REACT_APP_API_URL=http://<ALB-DNS>
```
2. Build:
```
npm run build
```
3. Deploy to EC2, S3, or CloudFront

---

# ✅ Expected Output
- App accessible publicly
- Backend instances receive balanced traffic
- ALB ensures fault tolerance

---

# ✅ Author
AWS Deployment Practice – Full Stack App with Load Balancing
