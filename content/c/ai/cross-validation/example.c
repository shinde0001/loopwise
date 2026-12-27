#include <math.h>
#include <stdio.h>
#define DAYS 12
#define PARTS 4

float x[DAYS] = {1.03f, 1.41f, 2.12f, 2.42f, 3.06f, 3.68f, 4.01f, 4.36f, 4.93f, 5.23f, 5.71f, 6.12f};
float y[DAYS] = {3.3f, 5.1f, 7.6f, 4.7f, 4.6f, 9.0f, 9.5f, 10.0f, 10.5f, 10.5f, 13.7f, 13.3f};

float predict(float wanted, int k, int test_part) {
    int used[DAYS] = {0};
    float sum = 0.0f;
    for (int round = 0; round < k; round++) {
        int best = -1;
        for (int i = 0; i < DAYS; i++) {
            if (i % PARTS == test_part || used[i]) {
                continue;
            }
            if (best < 0 || fabsf(x[i] - wanted) < fabsf(x[best] - wanted)) {
                best = i;
            }
        }
        used[best] = 1;
        sum += y[best];
    }
    return sum / k;
}

float part_loss(int k, int test_part) {
    float sum = 0.0f;
    int count = 0;
    for (int i = 0; i < DAYS; i++) {
        if (i % PARTS == test_part) {
            float miss = predict(x[i], k, test_part) - y[i];
            sum += miss * miss;
            count++;
        }
    }
    return sum / count;
}

int main(void) {
    float losses[PARTS];
    float mean = 0.0f;
    float spread = 0.0f;
    for (int part = 0; part < PARTS; part++) {
        losses[part] = part_loss(3, part);
        mean += losses[part] / PARTS;
        printf("part %d is the test: loss %.2f\n", part, losses[part]);
    }
    for (int part = 0; part < PARTS; part++) {
        spread += (losses[part] - mean) * (losses[part] - mean) / PARTS;
    }
    printf("mean %.2f, spread %.2f\n", mean, sqrtf(spread));
    return 0;
}
