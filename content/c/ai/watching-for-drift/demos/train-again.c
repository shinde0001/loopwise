#include <stdio.h>

struct line { float weight, bias; };

float loss(struct line m, const float *x, const float *y, int n) {
    float sum = 0;
    for (int i = 0; i < n; i++) {
        float error = m.weight * x[i] + m.bias - y[i];
        sum += error * error;
    }
    return sum / n;
}

struct line fit(const float *x, const float *y, int n) {
    struct line m = {0, 0};
    for (int e = 0; e < 2000; e++) {
        float slope_w = 0, slope_b = 0;
        for (int i = 0; i < n; i++) {
            float error = m.weight * x[i] + m.bias - y[i];
            slope_w += 2 * error * x[i] / n;
            slope_b += 2 * error / n;
        }
        m.weight -= 0.05f * slope_w;
        m.bias -= 0.05f * slope_b;
    }
    return m;
}

int main(void) {
    /* New days, with the right answers. The last two are kept back for the test. */
    const float x[] = {1, 2, 3, 4, 1.5f, 3.5f};
    const float y[] = {2.2f, 2.9f, 4.1f, 4.9f, 2.4f, 4.6f};
    struct line old = {2, 1};
    struct line fresh = fit(x, y, 4);
    float old_loss = loss(old, x + 4, y + 4, 2);
    float new_loss = loss(fresh, x + 4, y + 4, 2);
    printf("old model: p = %.2f * x + %.2f, loss on new days %.2f\n", old.weight, old.bias, old_loss);
    printf("new model: p = %.2f * x + %.2f, loss on new days %.2f\n", fresh.weight, fresh.bias, new_loss);
    printf("%s\n", new_loss < old_loss ? "use the new one, keep the old file" : "keep the old one");
    return 0;
}
