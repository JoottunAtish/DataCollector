FROM node:lts-alpine3.23 AS build

WORKDIR /app

COPY package*.json ./

COPY . .

RUN npm install

RUN npm run build --configuration=production


FROM nginx:alpine


COPY --from=build /app/dist/dataCollection/browser /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]