def relu(v):
    return max(v, 0)


def lamp_check(photo):
    surround_left, surround_right, lamp_left, lamp_right = photo
    brighter = relu(lamp_left + lamp_right - surround_left - surround_right)
    darker = relu(surround_left + surround_right - lamp_left - lamp_right)
    return [3 * brighter, 3 * darker + 1]


for photo in [[0.1, 0.2, 0.9, 0.8], [0.6, 0.5, 0.3, 0.2]]:
    print([round(score, 2) for score in lamp_check(photo)])
