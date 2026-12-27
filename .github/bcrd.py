"""Lee la compra y la venta por separado y publica únicamente la venta del dólar."""
import json
import re
import sys
from datetime import date, datetime
from decimal import Decimal
from zoneinfo import ZoneInfo

MESES = 'enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split()
FECHA = r'(\d{1,2} (?:de )?[a-z]+ (?:de(?:l)? )?\d{4})'
VALOR = r'RD\s*\$\s*(\d{1,3}[.,]\d{1,4})\s*/\s*US\s*\$'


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
    if not (inicio <= hoy <= fin and 0 <= (fin - inicio).days <= 10):
        raise ValueError('Vigencia no válida para la fecha de hoy.')
    return {'cierre': inicio.isoformat(), 'hasta': fin.isoformat(), 'venta': f'{venta:.4f}'}


if __name__ == '__main__':
    hoy = datetime.now(ZoneInfo('America/Santo_Domingo')).date()
    print(json.dumps(extraer(sys.stdin.read(), hoy), separators=(',', ':')))
