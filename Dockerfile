FROM node:24-alpine
ENV NODE_ENV=production HOST=0.0.0.0 PORT=8787 DATA_DIR=/var/lib/shiji
WORKDIR /app
COPY package.json news-server.js news-service.js reading-service.js ./
COPY index.html app.js styles.css vocab-data.js listening-data.js listening-client.js reading-client.js vocab-sources.html manifest.webmanifest icon.svg sw.js ./
COPY audio/ ./audio/
COPY tests/ ./tests/
RUN npm run check && npm test && mkdir -p /var/lib/shiji && chown node:node /var/lib/shiji
USER node
EXPOSE 8787
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 CMD node -e "fetch('http://127.0.0.1:' + process.env.PORT + '/healthz').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"
CMD ["node", "news-server.js"]
