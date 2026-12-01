DDM for docker

This project is to enable running Audinate's Dante Domain Controller in a docker environment.
The design goal is to rely on docker-native constructs and best practices for service isolation and orchestration.


TODO:
- [x] combine web and svc instances of mongodb into one
- [x] configure nginx container
- [x] add a netaudio container to provide a virtual dante device
- [x] ddm-web container build process should include downloading and/or extracting the DDM distribution into the container image
- [ ] review ports and firewall requirements
- [ ] letsencrypt for ssl certs?
- [ ] structured logging
- [ ] LDAP integration
