FROM busybox:1.37.0-musl@sha256:f6a95d611e0a8780fabdb2aec43e31275b2720dfefa3e41b16835bfc42454478
COPY site/ /srv/site/
RUN printf '.json:application/json\n' > /etc/httpd.conf
USER 65534:65534
EXPOSE 8080
CMD ["httpd", "-f", "-p", "8080", "-h", "/srv/site"]
