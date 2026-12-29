"""Small counterexamples for the chapter validator."""
import unittest
from logic import validate


def step(key, after='', need='', take='', keep=(), bypass=()):
    return dict(flag=key, requires=after.split(), need=need, take=take,
                keep=list(keep), bypass=list(bypass))


def run(*steps):
    return validate(dict(id='scene',steps=list(steps)))


class Logic(unittest.TestCase):
    def test_unknown(self):
        with self.assertRaisesRegex(ValueError, 'unknown prerequisites'):
            run(step('a','lost'))

    def test_duplicate(self):
        with self.assertRaisesRegex(ValueError, 'duplicate action'):
            run(step('a'), step('a'))

    def test_cycle(self):
        with self.assertRaisesRegex(ValueError, 'dead end'):
            run(step('a','b'), step('b','a'))

    def test_consume(self):
        with self.assertRaisesRegex(ValueError, 'dead end.*cut.*knife'):
            run(step('find',take='knife'),step('cut','find','knife'),step('return','cut','knife'))

    def test_keep(self):
        self.assertEqual(4,run(step('find',take='knife'),step('cut','find','knife',keep=['knife']),
                               step('return','cut','knife')))

    def test_unreachable(self):
        with self.assertRaisesRegex(ValueError, 'unreachable actions'):
            run(step('a','b'),step('b'))

    def test_bypass(self):
        with self.assertRaisesRegex(ValueError, 'dead end.*unlock'):
            run(step('look'),step('unlock',bypass=['look']),step('exit','look unlock'))
        self.assertGreater(run(step('look'),step('unlock',bypass=['look']),step('exit','unlock')),3)

    def test_overflow(self):
        with self.assertRaisesRegex(ValueError, 'bag overflow'):
            run(*(step(str(i),take=str(i)) for i in range(5)),step('exit','0 1 2 3 4'))


if __name__=='__main__':
    unittest.main()
