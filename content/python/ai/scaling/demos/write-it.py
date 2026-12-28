mean = 24.0
spread = 13.4
months = [1, 24, 48, 60]

for value in months:
    z = (value - mean) / spread
    print(f"{value:3} months -> {z:5.2f}")
