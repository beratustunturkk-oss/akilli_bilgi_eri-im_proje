"""Sparse VSM reference implementation using Python dictionaries."""
import math
import re
from collections import Counter

def tokenize(text):
    return re.findall(r'[^\W_]+', text.replace('I','ı').replace('İ','i').lower())

class VSM:
    def __init__(self, documents):
        self.documents = list(documents)
        self.raw = [Counter(tokenize(d)) for d in self.documents]
        self.df = Counter(t for row in self.raw for t in row)
    def vector(self, row, scheme, normalize=True):
        v = {}
        peak = max(row.values(), default=1)
        for t, f in row.items():
            if t not in self.df:
                continue
            w = 1+math.log10(f) if scheme[0]=='l' else .5+.5*f/peak if scheme[0]=='a' else f
            if scheme[1]=='t':
                w *= math.log10(len(self.documents)/self.df[t])
            if w:
                v[t] = w
        length = math.sqrt(sum(w*w for w in v.values()))
        if normalize and scheme[2]=='c' and length:
            return {t:w/length for t,w in v.items()}
        return v
    def search(self, query, mode='ltc.ntc', normalize=True):
        d,q = ('ntc','ntc') if mode=='basic' else mode.split('.')
        qv = self.vector(Counter(tokenize(query)),q,normalize)
        scores = []
        for i,row in enumerate(self.raw):
            v = self.vector(row,d,normalize)
            score = sum(w*v.get(t,0) for t,w in qv.items())
            if score>0:
                scores.append((i,score))
        return sorted(scores,key=lambda x:(-x[1],x[0]))
