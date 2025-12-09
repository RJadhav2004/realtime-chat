# Real-time Chat App (Node.js + Socket.IO)

## Description
A minimal real-time chat application using Node.js, Express and Socket.IO.
Serves a static client and enables real-time messaging.

## Run locally (Node)
1. Install Node.js (v18+ recommended)
2. npm install
3. npm start
4. Open http://localhost:3000 in multiple browser windows

## Run with Docker
Build:
```
docker build -t realtime-chat .
docker run -p 3000:3000 realtime-chat
```
Or with docker-compose:
```
docker-compose up --build
```

## Kubernetes (example)
Apply:
```
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml
```

## Project structure
```
realtime-chat/
  ├── src/
  │   ├── public/
  │   │   ├── index.html
  │   │   └── main.js
  │   └── server.js
  ├── package.json
  ├── Dockerfile
  ├── docker-compose.yml
  └── k8s/
      ├── deployment.yaml
      └── service.yaml
```
