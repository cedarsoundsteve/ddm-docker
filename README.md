DDM for docker

This project is to enable running Audinate's Dante Domain Controller in a docker environment.
The design goal is to rely on docker-native constructs and best practices for service isolation and orchestration.


TODO:
- [x] combine web and svc instances of mongodb into one
- [x] configure nginx container
- [ ] ddm-web container build process should include downloading and/or extracting the DDM distribution into the container image
- [ ] letsencrypt for ssl certs?
- [ ] structured logging
