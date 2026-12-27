#include <stdio.h>
#include <math.h>

#define TRAIN 4
#define INPUTS 2

struct scaler {
    float mean;
    float spread;
};

static struct scaler fit(const float table[TRAIN][INPUTS], int column) {
    float sum = 0.0f, squares = 0.0f;
    for (int i = 0; i < TRAIN; i++) {
        sum += table[i][column];
    }
    float mean = sum / TRAIN;
    for (int i = 0; i < TRAIN; i++) {
        float distance = table[i][column] - mean;
        squares += distance * distance;
    }
    return (struct scaler){mean, sqrtf(squares / TRAIN)};
}

static float scale(struct scaler s, float value) {
    return (value - s.mean) / s.spread;
}

int main(void) {
    const float train[TRAIN][INPUTS] = {
        {28.0f, 1000.0f}, {32.0f, 3000.0f}, {28.0f, 3000.0f}, {32.0f, 1000.0f},
    };
    const float fresh[INPUTS] = {36.0f, 2500.0f};

    struct scaler degrees = fit(train, 0);
    struct scaler notes = fit(train, 1);
    printf("degrees: mean %.1f spread %.1f\n", degrees.mean, degrees.spread);
    printf("notes:   mean %.1f spread %.1f\n", notes.mean, notes.spread);
    for (int i = 0; i < TRAIN; i++) {
        printf("train %4.1f %4.1f\n", scale(degrees, train[i][0]), scale(notes, train[i][1]));
    }
    printf("fresh %4.1f %4.1f\n", scale(degrees, fresh[0]), scale(notes, fresh[1]));
    return 0;
}
