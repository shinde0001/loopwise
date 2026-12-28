new = (24, 3)
members = [("A", 25, 0, 0), ("B", 36, 3, 1)]
spread = (14, 1)

for name, months, complaints, left in members:
    raw = ((months - new[0]) ** 2 + (complaints - new[1]) ** 2) ** 0.5
    scaled = (((months - new[0]) / spread[0]) ** 2 + ((complaints - new[1]) / spread[1]) ** 2) ** 0.5
    print(name, "label", left, "raw gap", round(raw, 2), "scaled gap", round(scaled, 2))
