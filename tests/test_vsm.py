import unittest
from src.vsm import VSM, tokenize
class TestVSM(unittest.TestCase):
    def setUp(self):
        self.engine=VSM(['robot sensör motor','veritabanı sql','robot kontrol'])
    def test_token(self):
        self.assertEqual(tokenize('BİLGİ IŞIK'),['bilgi','ışık'])
    def test_search(self):
        self.assertEqual(self.engine.search('sql')[0][0],1)
    def test_empty(self):
        self.assertEqual(self.engine.search(''),[])
    def test_modes(self):
        for mode in ['ltc.ntc','nnc.atc','basic']:
            self.assertTrue(all(0<s<=1+1e-12 for _,s in self.engine.search('robot',mode)))
if __name__=='__main__':
    unittest.main()
