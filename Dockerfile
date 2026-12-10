FROM node:22-bookworm-slim AS build

WORKDIR /resume

RUN apt-get update \
    && apt-get install -y --no-install-recommends chromium fonts-liberation \
    && rm -rf /var/lib/apt/lists/* \
    && PUPPETEER_SKIP_DOWNLOAD=true npm install -g resume-cli \
    && npm install jsonresume-theme-macchiato jsonresume-theme-elegant jsonresume-theme-even \
    && npm cache clean --force

COPY . .
RUN mkdir public \
    && resume export public/index.html --theme elegant \
    && PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium RESUME_PUPPETEER_NO_SANDBOX=1 \
       resume export public/cv.pdf --theme macchiato \
    && node scripts/add-cv-download.cjs


FROM busybox:1.35

# Create a non-root user to own the files and run our server
RUN adduser -D static \
    && printf '.pdf:application/pdf\n' > /etc/httpd.conf
USER static
WORKDIR /home/static

COPY --from=build /resume/public .

EXPOSE 4000
CMD ["busybox", "httpd", "-f", "-v", "-p", "4000"]
