import numpy

parts = numpy.__version__.split(".")
print(type(numpy.__version__).__name__)
print(len(parts) >= 2, parts[0].isdigit(), parts[1].isdigit())
