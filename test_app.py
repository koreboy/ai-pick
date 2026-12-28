import unittest
import tempfile
from pathlib import Path
import app


class Smoke(unittest.TestCase):
    def test_sample(self):
        self.assertIn("model", app.inspect("sample.json")["missing"])
