#include <math.h>
#include <stdio.h>
#define DAYS 12
#define PARTS 4

float x[DAYS] = {1.03f, 1.41f, 2.12f, 2.42f, 3.06f, 3.68f, 4.01f, 4.36f, 4.93f, 5.23f, 5.71f, 6.12f};
float y[DAYS] = {3.3f, 5.1f, 7.6f, 4.7f, 4.6f, 9.0f, 9.5f, 10.0f, 10.5f, 10.5f, 13.7f, 13.3f};

int part_of(int i, int blocks) {
    return blocks ? i / (DAYS / PARTS) : i % PARTS;
}

float predict(float wanted, int k, int test_part, int blocks) {
    int used[DAYS] = {0};
    float sum = 0.0f;
    for (int round = 0; round < k; round++) {
        int best = -1;
        for (int i = 0; i < DAYS; i++) {
            if (part_of(i, blocks) == test_part || used[i]) {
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

float part_loss(int k, int test_part, int blocks) {
    float sum = 0.0f;
    int count = 0;
    for (int i = 0; i < DAYS; i++) {
        if (part_of(i, blocks) == test_part) {
            float miss = predict(x[i], k, test_part, blocks) - y[i];
            sum += miss * miss;
            count++;
        }
    }
    return sum / count;
}

int main(void) {
    for (int blocks = 0; blocks < 2; blocks++) {
        float mean = 0.0f;
        for (int part = 0; part < PARTS; part++) {
            mean += part_loss(3, part, blocks) / PARTS;
        }
        printf("%s: mean loss %.2f\n", blocks ? "cut into blocks " : "dealt like cards", mean);
    }
    return 0;
}
