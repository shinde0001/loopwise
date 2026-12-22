seconds = int(input())

hours = seconds // 3600
rest = seconds % 3600
minutes = rest // 60
rest = rest % 60

print(f"{hours} h {minutes} min {rest} s")
