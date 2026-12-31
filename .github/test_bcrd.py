"""Regresiones del cambio de año, la caché del CDN y los límites de precio."""
import io
import unittest
from contextlib import redirect_stderr
from datetime import date
from unittest.mock import Mock

from bcrd import URL, Vencido, consultar, extraer

HOY = date(2026, 12, 31)
VIEJO = {'cierre': '2026-12-29', 'hasta': '2026-12-30', 'venta': '61.7851'}
NUEVO = {'cierre': '2026-12-31', 'hasta': '2027-01-05', 'venta': '61.8830'}


def boletin(dia=31, fin='5 de enero de 2027', venta='61.8830'):
    return (f'Compra y venta del Dólar Estadounidense, al cierre del {dia} de diciembre de 2026, '
            f'son de RD$61.4523/US$ y RD$ {venta}/US$, respectivamente.\nHasta el día {fin}.')


class PruebasBCRD(unittest.TestCase):
    def setUp(self):
        self.avisos = io.StringIO()
        self.enterContext(redirect_stderr(self.avisos))

    def test_venta_y_cambio_de_anio(self):
        for dia in (HOY, date(2027, 1, 1), date(2027, 1, 5)):
            self.assertEqual(extraer(boletin(venta='61,883'), dia), NUEVO)
        with self.assertRaises(Vencido):
            extraer(boletin(), date(2027, 1, 6))

    def test_primero_se_pide_una_copia_nueva(self):
        leer = Mock(return_value=boletin())
        self.assertEqual(consultar(VIEJO, HOY, leer), NUEVO)
        self.assertEqual(leer.call_count, 1)
        self.assertTrue(leer.call_args.args[0].startswith(URL + '?consulta='))

    def test_recupera_una_respuesta_vencida_o_un_fallo_de_red(self):
        for fallo in (boletin(29, '30 de diciembre de 2026'), TimeoutError()):
            leer = Mock(side_effect=[fallo, boletin()])
            self.assertEqual(consultar(VIEJO, HOY, leer), NUEVO)
            self.assertEqual(leer.call_args.args, (URL,))

    def test_no_sustituye_por_un_cierre_mas_viejo_aun_vigente(self):
        leer = Mock(return_value=boletin(30, '31 de diciembre de 2026'))
        self.assertEqual(consultar(NUEVO, HOY, leer), NUEVO)
        self.assertIn('Se conserva', self.avisos.getvalue())

    def test_nunca_prorroga_la_referencia(self):
        for fallo in (boletin(29, '30 de diciembre de 2026'), TimeoutError()):
            with self.assertRaisesRegex(ValueError, 'No hay boletín vigente'):
                consultar(VIEJO, HOY, Mock(side_effect=[fallo, fallo]))

    def test_rechaza_futuro_ambiguedades_anomalias_y_fechas_invalidas(self):
        for entrada in (boletin() * 2, 'sin tasas', boletin(venta='60.1'), boletin(venta='71.0'),
                        boletin(venta='61.88301'), boletin(fin='11 de enero de 2027'),
                        boletin(fin='29 de diciembre de 2026')):
            with self.subTest(entrada=entrada), self.assertRaises(ValueError):
                consultar(VIEJO, HOY, Mock(return_value=entrada))
        with self.assertRaises(ValueError):
            extraer(boletin(), date(2026, 12, 30))

    def test_rechaza_salto_entre_boletines_y_referencia_corrupta(self):
        for dato in ('52.0000', '70.0000', '61.78'):
            with self.assertRaises(ValueError):
                consultar({**VIEJO, 'venta': dato}, HOY, Mock(return_value=boletin()))


if __name__ == '__main__':
    unittest.main()
