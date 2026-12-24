"""Sirve los archivos en memoria bajo una subruta, incluso sin red."""
from pathlib import Path
from shutil import which
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[1]
BASE = 'http://localhost/Aula-Studio/'


def launch(pw):
    chromium = which('chromium')
    return (pw.chromium.launch(executable_path=chromium) if chromium
            else pw.chromium.launch(channel='msedge'))


def local_files(page):
    def respond(route):
        path = urlparse(route.request.url).path.removeprefix('/Aula-Studio/')
        file = (ROOT / path).resolve()
        if ROOT in file.parents and file.is_file():
            route.fulfill(path=file)
        else:
            route.abort()
    page.route(BASE + '**', respond)
