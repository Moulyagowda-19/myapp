# Use Node.js for frontend/backend (adjust if you have different stack)
FROM node:18

# Set working directory
WORKDIR /app

# Copy package files first for better caching
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy all other files
COPY . .

# Expose the app port (change if your app uses different port)
EXPOSE 3000
EXPOSE 5000

# Start the app
CMD ["npm", "start"]
