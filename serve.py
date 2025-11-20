"""Lightweight static file server for the Australian landscapes site."""

from http.server import SimpleHTTPRequestHandler
from socketserver import TCPServer
from pathlib import Path


def main() -> None:
    site_root = Path(__file__).parent
    handler = SimpleHTTPRequestHandler
    port = 8000

    print(f"Serving {site_root} on http://localhost:{port}")
    with TCPServer(("", port), handler) as httpd:
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServer stopped.")


if __name__ == "__main__":
    main()

