#include <stdio.h>
#include <math.h>

int main(void) {
    const float boxes[6] = {4.0f, 8.0f, 5.0f, 9.0f, 4.0f, 6.0f};
    float with_tomorrow = 0.0f, honest = 0.0f;
    for (int day = 1; day < 5; day++) {
        float around = (boxes[day - 1] + boxes[day] + boxes[day + 1]) / 3;
        float before = boxes[day - 1];
        with_tomorrow += fabsf(around - boxes[day]);
        honest += fabsf(before - boxes[day]);
    }
    printf("mean of three days, the day itself inside: wrong by %.2f boxes\n", with_tomorrow / 4);
    printf("only the day before:                       wrong by %.2f boxes\n", honest / 4);
    return 0;
}
