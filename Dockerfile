FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .

# Vite embebe estas variables en el bundle en build-time.
# Pasar la IP/DNS real de cada instancia con --build-arg al buildear en EC2.
ARG VITE_API_URL=/api
ARG VITE_IA_URL
ARG VITE_SUPABASE_PETS_URL
ARG VITE_SUPABASE_PETS_ANON_KEY
ARG VITE_SUPABASE_VETS_URL
ARG VITE_SUPABASE_VETS_ANON_KEY
ENV VITE_API_URL=$VITE_API_URL \
    VITE_IA_URL=$VITE_IA_URL \
    VITE_SUPABASE_PETS_URL=$VITE_SUPABASE_PETS_URL \
    VITE_SUPABASE_PETS_ANON_KEY=$VITE_SUPABASE_PETS_ANON_KEY \
    VITE_SUPABASE_VETS_URL=$VITE_SUPABASE_VETS_URL \
    VITE_SUPABASE_VETS_ANON_KEY=$VITE_SUPABASE_VETS_ANON_KEY

RUN npx vite build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
