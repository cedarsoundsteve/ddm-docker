FROM rockylinux:9

COPY --chmod=755 ./ddm-1.9.2.26645_linux_x64.sh /tmp/ddm-install.sh

RUN /tmp/ddm-install.sh
