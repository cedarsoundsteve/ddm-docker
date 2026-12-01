FROM node:14-alpine

# many of the scripts use BASH_SOURCE to find the path the script is in
RUN apk add --no-cache bash

RUN mkdir -p /opt/audinate/ddm \
    /opt/audinate/ddm-package

WORKDIR /opt/audinate/ddm

ADD --chmod=755 https://audinate-software-updates.sgp1.cdn.digitaloceanspaces.com/DDM/1/1.9/1.9.2/ddm-1.9.2.26645_linux_x64.sh ../

RUN tail -n+58 ../ddm-1.9.2.26645_linux_x64.sh | tar xz -C "../ddm-package"

RUN tar xf ../ddm-package/ddm.tar.gz -C ./ && \
    rm -rf ../ddm-package

RUN echo "1.9.2.26645" > ddm-version.txt

RUN touch conf/keyfile

RUN echo "interface=eth0" >> conf/ddm.conf

# disable db migration checking, which fails because mongodb is not local to this container
RUN sed -i '1193s/^/# /' scripts/migrate-meteordb.sh && \
    sed -i '1199s/^/# /' scripts/migrate-meteordb.sh

ENTRYPOINT ["node"]

CMD ["web/main.js"]
