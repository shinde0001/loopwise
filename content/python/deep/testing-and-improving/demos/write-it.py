results = [(4, 0.1, 232), (32, 0.1, 275), (64, 0.01, 277), (32, 3.0, 29)]

best = max(results, key=lambda r: r[2])
for hidden, rate, score in results:
    mark = "  <- chosen" if score == best[2] else ""
    print(f"hidden {hidden:2d}, rate {rate:<4}: {score / 287:.1%}{mark}")
