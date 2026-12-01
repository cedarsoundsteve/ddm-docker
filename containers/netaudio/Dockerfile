FROM python:3-alpine

ENV PATH="/usr/local/bin:/root/.local/bin:${PATH}"

RUN apk add --no-cache alsa-lib

RUN pip install uv

RUN uv tool install netaudio

ENTRYPOINT ["netaudio"]
