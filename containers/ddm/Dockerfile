FROM meteor/node:14.21.4

RUN mkdir -p /opt/audinate/ddm \
    /var/local/audinate/tls \
    /var/local/audinate/licensing \
    /var/log/audinate/ddm/core \
    /var/log/audinate/ddm/state

ENV DDM_PATH_INSTALL=/opt/audinate/ddm

WORKDIR /opt/audinate/ddm

COPY ddm-extract/staging/ ./

RUN npm install


CMD ['/usr/local/v14.21.4/bin/node', 'web/main.js']
