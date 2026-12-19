FROM node:20-alpine

WORKDIR /app

# Copy lockfiles first for Docker layer caching
COPY package.json package-lock.json ./
RUN npm ci

# Copy application source
COPY . .

EXPOSE 5173

CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--port", "5173"]
