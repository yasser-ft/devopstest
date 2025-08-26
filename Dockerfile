FROM node:18
ENV MONGO_DB_USERNAME=root \
    MONGO_DB_PWD=12345
RUN mkdir -p /home/app
COPY . /home/app
CMD [ "node","/home/app/server.js" ]