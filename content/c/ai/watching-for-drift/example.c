#include <stdio.h>
#include <stdbool.h>
#include <math.h>

#define DAYS 5
#define WEEKS 5
#define LIMIT 1.0f

static const float training[DAYS] = {250, 220, 280, 240, 260};
static const float weeks[WEEKS][DAYS] = {
    {255, 235, 270, 245, 250},
    {240, 262, 248, 271, 229},
    {268, 259, 281, 262, 270},
    {290, 284, 301, 279, 296},
    {305, 311, 298, 316, 310},
};
static const int not_sure[WEEKS] = {3, 5, 6, 14, 19};

float mean(const float *v, int n) {
    float sum = 0;
    for (int i = 0; i < n; i++) {
        sum += v[i];
    }
    return sum / n;
}

float spread(const float *v, int n) {
    float m = mean(v, n), sum = 0;
    for (int i = 0; i < n; i++) {
        sum += (v[i] - m) * (v[i] - m);
    }
    return sqrtf(sum / n);
}

int main(void) {
    const float usual = mean(training, DAYS);
    const float usual_spread = spread(training, DAYS);
    const int usual_not_sure = 4;
    int in_a_row = 0;
    printf("training: mean %.0f, spread %.0f, not sure %d of 100\n", usual, usual_spread, usual_not_sure);
    for (int w = 0; w < WEEKS; w++) {
        float moved = fabsf(mean(weeks[w], DAYS) - usual) / usual_spread;
        bool strange = moved > LIMIT || not_sure[w] > 2 * usual_not_sure;
        in_a_row = strange ? in_a_row + 1 : 0;
        printf("week %d: mean %.0f, moved %.2f, not sure %2d", w + 1, mean(weeks[w], DAYS), moved, not_sure[w]);
        printf("%s\n", in_a_row >= 2 ? "  ALARM" : strange ? "  strange" : "");
    }
    return 0;
}
