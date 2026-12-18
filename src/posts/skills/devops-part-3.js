const post = {
    blocks: [
        { type: "p", text: "Nginx sits between the internet and your app. It handles HTTPS, serves static files and passes API calls on, so your app doesn't have to." },
        { type: "flow", caption: "One public entry point, and nothing else is reachable from outside.", steps: [
            ["Browser", "HTTPS"],
            ["Nginx", "certificate, limits, static files"],
            ["App server", "plain HTTP on a private port"],
        ] },

        { type: "h2", text: "The full config" },
        { type: "code", lang: "nginx", code: `limit_req_zone $binary_remote_addr zone=login:10m rate=5r/m;

map $http_upgrade $connection_upgrade {
    default upgrade;
    ''      close;
}

upstream api {
    server 127.0.0.1:3000;
    keepalive 32;
}

server {
    listen 80;
    server_name example.com;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl;
    server_name example.com;

    ssl_certificate     /etc/letsencrypt/live/example.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/example.com/privkey.pem;

    root /var/www/app;
    client_max_body_size 10m;

    gzip on;
    gzip_types text/css application/javascript application/json image/svg+xml;

    # Files with a hash in the name never change
    location /assets/ {
        add_header Cache-Control "public, max-age=31536000, immutable";
        try_files $uri =404;
    }

    location = /api/login {
        limit_req zone=login burst=5 nodelay;
        proxy_pass http://api;
        include /etc/nginx/proxy_headers.conf;
    }

    location /api/ {
        proxy_pass http://api;
        include /etc/nginx/proxy_headers.conf;
    }

    # Single-page app: unknown paths get index.html
    location / {
        add_header Cache-Control "no-cache";
        try_files $uri /index.html;
    }
}` },
        { type: "p", text: "The shared headers live in one file, /etc/nginx/proxy_headers.conf:" },
        { type: "code", lang: "nginx", code: `proxy_http_version 1.1;
proxy_set_header Host $host;
proxy_set_header X-Real-IP $remote_addr;
proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
proxy_set_header X-Forwarded-Proto $scheme;
proxy_set_header Upgrade $http_upgrade;
proxy_set_header Connection $connection_upgrade;` },
        { type: "p", text: "The last two lines, together with the map at the top, make WebSockets work." },

        { type: "h2", text: "Which location wins?" },
        { type: "ol", items: [
            [null, "An exact match with the equals sign."],
            [null, "The longest matching prefix, if it is marked with ^~."],
            [null, "The first matching regular expression."],
            [null, "Otherwise, the longest matching prefix."],
        ] },

        { type: "h2", text: "The slash that breaks everything" },
        { type: "p", text: "With proxy_pass http://api; the path is passed on unchanged: /api/tasks stays /api/tasks. With proxy_pass http://api/; the matched part is replaced: /api/tasks becomes /tasks. One character decides." },

        { type: "h2", text: "Common errors" },
        { type: "table", head: ["Error", "Usual cause"], rows: [
            ["502 Bad Gateway", "The app is down or listens on another port"],
            ["504 Gateway Timeout", "The app is too slow. Fix the app before raising the limit"],
            ["413 Content Too Large", "client_max_body_size is too small"],
            ["404 after refreshing a page", "The fallback to index.html is missing"],
            ["403 Forbidden", "Nginx can't read the files or a folder above them"],
        ] },

        { type: "h2", text: "Change it safely" },
        { type: "code", lang: "bash", code: `sudo nginx -t && sudo systemctl reload nginx` },
        { type: "p", text: "The test catches syntax errors, and a reload keeps current connections open. Be careful with add_header: if a location sets its own header, it stops inheriting those from the server block." },
    ],
};

export default post;
