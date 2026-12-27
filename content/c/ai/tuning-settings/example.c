#include <stdio.h>
#include <math.h>

#define COUNT(a) (int)(sizeof(a) / sizeof((a)[0]))

struct day { float x, y; };
struct line { float weight, bias; };

static const struct day train[] = {{1, 3.4f}, {2, 4.7f}, {3, 7.3f}, {4, 8.8f}};
static const struct day validation[] = {{1.5f, 4.1f}, {3.5f, 7.9f}};
static const struct day test[] = {{2.5f, 6.2f}, {4.5f, 9.8f}};

float loss(struct line m, const struct day *days, int n) {
    float sum = 0;
    for (int i = 0; i < n; i++) {
        float error = m.weight * days[i].x + m.bias - days[i].y;
        sum += error * error;
    }
    return sum / n;
}

struct line fit(float rate, int epochs) {
    struct line m = {0, 0};
    int n = COUNT(train);
    for (int e = 0; e < epochs; e++) {
        float slope_w = 0, slope_b = 0;
        for (int i = 0; i < n; i++) {
            float error = m.weight * train[i].x + m.bias - train[i].y;
            slope_w += 2 * error * train[i].x / n;
            slope_b += 2 * error / n;
        }
        m.weight -= rate * slope_w;
        m.bias -= rate * slope_b;
    }
    return m;
}

int main(void) {
    const float rates[] = {0.001f, 0.01f, 0.1f, 0.2f};
    const int epochs[] = {20, 200};
    struct line best = {0, 0};
    float best_loss = INFINITY;
    for (int r = 0; r < COUNT(rates); r++) {
        for (int e = 0; e < COUNT(epochs); e++) {
            struct line m = fit(rates[r], epochs[e]);
            float v = loss(m, validation, COUNT(validation));
            printf("rate %.3f, %3d epochs: validation loss ", rates[r], epochs[e]);
            if (v < 1000) {
                printf("%.3f\n", v);
            } else {
                printf("too large\n");
            }
            if (v < best_loss) {
                best_loss = v;
                best = m;
            }
        }
    }
    printf("chosen: p = %.2f * x + %.2f\n", best.weight, best.bias);
    printf("test loss, once: %.3f\n", loss(best, test, COUNT(test)));
    return 0;
}
