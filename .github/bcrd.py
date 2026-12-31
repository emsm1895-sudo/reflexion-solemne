"""Lee la compra y la venta por separado y publica únicamente la venta del dólar."""
import json
import re
import subprocess
import sys
import time
from datetime import date, datetime
from decimal import Decimal
from zoneinfo import ZoneInfo

URL = 'https://cdn.bancentral.gov.do/documents/estadisticas/mercado-cambiario/documents/tasaus_mc.pdf'
ZONA = ZoneInfo('America/Santo_Domingo')
MESES = 'enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split()
FECHA = r'(\d{1,2} (?:de )?[a-z]+ (?:de(?:l)? )?\d{4})'
VALOR = r'RD\s*\$\s*(\d{1,3}[.,]\d{1,4})\s*/\s*US\s*\$'


class Vencido(ValueError):
    pass


def dia(texto):
    d, m, a = re.findall(r'\d+|[a-z]+', re.sub(r' del? ', ' ', texto))
    return date(int(a), MESES.index(m) + 1, int(d))


def extraer(texto, hoy):
    texto = ' '.join(texto.lower().split())
    expresion = (
        r'compra y venta del d[oó]lar estadounidense.{0,40}?cierre del?\s+' + FECHA
        + r'.{0,65}?' + VALOR + r'\s+y\s+' + VALOR
        + r'.{0,175}?hasta el (?:d[ií]a )?' + FECHA
    )
    partes = re.findall(expresion, texto, re.I)
    if len(partes) != 1:
        raise ValueError('No se reconoce un único par de tipos de cambio.')
    inicio, compra, venta, fin = partes[0]
    inicio, fin = dia(inicio), dia(fin)
    compra, venta = (Decimal(x.replace(',', '.')) for x in (compra, venta))
    if not (30 <= compra <= venta <= 120 and venta <= compra * Decimal('1.10')):
        raise ValueError('El par publicado requiere revisión.')
    if inicio > hoy or not 0 <= (fin - inicio).days <= 10:
        raise ValueError(f'Fechas de boletín no válidas: {inicio} a {fin} para {hoy}.')
    if fin < hoy:
        raise Vencido(f'El boletín del {inicio} venció el {fin}. Hoy en RD es {hoy}.')
    return {'cierre': inicio.isoformat(), 'hasta': fin.isoformat(), 'venta': f'{venta:.4f}'}


def descargar(url):
    # Un solo PDF, sin seguir redirecciones, sin archivos persistentes ni texto externo en los registros.
    pdf = subprocess.run([
        'curl', '-fsS', '--max-time', '25', '--max-filesize', '3000000',
        '--retry', '1', '--retry-max-time', '35', '-H', 'Cache-Control: no-cache', url
    ], check=True, stdout=subprocess.PIPE, timeout=65).stdout
    if not pdf.startswith(b'%PDF-'):
        raise ValueError('El origen no devolvió un PDF.')
    return subprocess.run(
        ['pdftotext', '-layout', '-', '-'], input=pdf, stdout=subprocess.PIPE,
        stderr=subprocess.PIPE, check=True, timeout=10
    ).stdout.decode('utf-8')


def consultar(previo, hoy, leer=descargar):
    inicio, fin = (date.fromisoformat(previo[k]) for k in ('cierre', 'hasta'))
    if (not 0 <= (fin - inicio).days <= 10 or inicio > hoy
            or not re.fullmatch(r'[0-9]{2,3}\.[0-9]{4}', previo['venta'])
            or not 30 <= Decimal(previo['venta']) <= 120):
        raise ValueError('Revisar la referencia almacenada.')

    # Algunos nodos del CDN conservan un cierre anterior incluso cuando aún es válido.
    # Consultar primero una URL nueva del mismo boletín y reservar la canónica como respaldo.
    for url in (f'{URL}?consulta={time.time_ns()}', URL):
        try:
            dato = extraer(leer(url), hoy)
        except Vencido as exc:
            print(f'::warning::{exc}', file=sys.stderr)
            continue
        except (subprocess.SubprocessError, OSError):
            print('::warning::No se pudo descargar o leer el PDF del BCRD.', file=sys.stderr)
            continue
        if dato['cierre'] < previo['cierre'] or dato['hasta'] < previo['hasta']:
            print('::warning::El boletín recibido es anterior al publicado.', file=sys.stderr)
            continue
        proporcion = Decimal(dato['venta']) / Decimal(previo['venta'])
        if not Decimal('0.90') <= proporcion <= Decimal('1.10'):
            raise ValueError('La venta varió más del 10 %. Requiere revisión.')
        return dato

    if hoy <= fin:
        print(f'::warning::Sin actualización. Se conserva el cierre del {inicio} solo hasta {fin}.',
              file=sys.stderr)
        return previo
    raise ValueError(f'No hay boletín vigente para {hoy}. La última referencia venció el {fin}.')


if __name__ == '__main__':
    hoy = datetime.now(ZONA).date()
    if sys.argv[1:] == ['--consultar']:
        dato = consultar(json.load(sys.stdin), hoy)
        if datetime.now(ZONA).date().isoformat() > dato['hasta']:
            raise ValueError('El boletín venció durante la consulta.')
    else:
        dato = extraer(sys.stdin.read(), hoy)
    print(json.dumps(dato, separators=(',', ':')))
