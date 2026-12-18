const post = {
    blocks: [
        { type: "p", text: "When a server misbehaves, you want a routine, not a search engine. Here is one, followed by the habits that keep shell scripts from causing the next incident." },

        { type: "h2", text: "The first five minutes" },
        { type: "table", head: ["Question", "Command", "What to look for"], rows: [
            ["Is it overloaded?", "uptime", "Load above the number of CPU cores"],
            ["Is memory full?", "free -h", "Little in \"available\", and swap in use"],
            ["Is the disk full?", "df -h and df -i", "100% of space, or of inodes"],
            ["What is using it?", "top", "Processes with high CPU or memory"],
            ["Who is listening?", "ss -tlnp", "Missing or unexpected ports"],
            ["What went wrong?", "journalctl -u myapp --since \"1 hour ago\"", "Errors just before the problem began"],
        ] },
        { type: "p", text: "A full disk causes the strangest errors, so check it early. Old logs and unused Docker images are the usual suspects." },

        { type: "h2", text: "A safe start for every script" },
        { type: "code", lang: "bash", code: `#!/usr/bin/env bash
set -euo pipefail

# -e  stop when a command fails
# -u  stop when a variable is not set
# -o pipefail  a pipeline fails if any part of it fails` },
        { type: "p", text: "Without -u, a missing variable in rm -rf \"$DIR/\" turns into rm -rf \"/\". Always put quotes around variables too, because file names can contain spaces." },

        { type: "h2", text: "A backup script you can trust" },
        { type: "code", lang: "bash", code: `#!/usr/bin/env bash
set -euo pipefail

usage() { echo "Usage: $0 SOURCE_DIR BACKUP_DIR [KEEP]" >&2; exit 2; }
[[ $# -ge 2 ]] || usage

source_dir=$1
backup_dir=$2
keep=\${3:-7}

[[ -d $source_dir ]] || { echo "No such directory: $source_dir" >&2; exit 1; }
mkdir -p "$backup_dir"

target="$backup_dir/backup-$(date +%Y%m%d-%H%M%S).tar.gz"
partial="$target.partial"
trap 'rm -f "$partial"' EXIT          # never leave half a backup behind

tar -czf "$partial" -C "$source_dir" .
tar -tzf "$partial" > /dev/null       # can it be read back?
mv "$partial" "$target"
echo "Created $target"

# Keep only the newest files. The names sort by date.
find "$backup_dir" -name 'backup-*.tar.gz' | sort -r | tail -n "+$((keep + 1))" |
  while IFS= read -r old; do
    rm -- "$old"
    echo "Removed $old"
  done` },
        { type: "flow", caption: "Other programs never see an unfinished file.", steps: [
            ["Write", "to a .partial file"],
            ["Verify", "read it back"],
            ["Rename", "in one step"],
            ["Clean up", "remove old backups"],
        ] },
        { type: "p", text: "A backup on the same server is not a backup. Copy it elsewhere, and practise restoring it." },

        { type: "h2", text: "Keep your app running with systemd" },
        { type: "code", lang: "ini", code: `[Unit]
Description=Tasks API
After=network-online.target
Wants=network-online.target

[Service]
User=tasks
WorkingDirectory=/opt/tasks
EnvironmentFile=/etc/tasks.env
ExecStart=/usr/bin/node server.js
Restart=on-failure
RestartSec=5

[Install]
WantedBy=multi-user.target` },
        { type: "p", text: "It restarts the app after a crash, starts it at boot and collects its logs in journalctl." },

        { type: "h2", text: "Basic server safety" },
        { type: "ul", items: [
            ["SSH keys only", "turn off password login, and test in a second session before you close the first."],
            ["One user per service", "never run an app as root."],
            ["Firewall", "open only the ports you serve."],
            ["Automatic security updates", "most break-ins use old, known holes."],
        ] },

        { type: "h2", text: "When to stop using Bash" },
        { type: "p", text: "Once a script needs arrays of records, JSON or complex error handling, switch to Python. Bash is best for gluing commands together." },
    ],
};

export default post;
