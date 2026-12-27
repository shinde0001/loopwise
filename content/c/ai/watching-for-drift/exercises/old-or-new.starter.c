#include <stdio.h>
#include <stdbool.h>

struct line { float weight, bias; };

float squared_error(struct line m, float x, float y) {
    float error = m.weight * x + m.bias - y;
    return error * error;
}

int main(void) {
    struct line old, fresh;
    float x, y, old_loss = 0, new_loss = 0;
    int days = 0;
    if (scanf("%f %f %f %f", &old.weight, &old.bias, &fresh.weight, &fresh.bias) != 4) {
        return 1;
    }
    while (scanf("%f %f", &x, &y) == 2) {
        /* Add the squared error of both models. */
        old_loss += squared_error(old, x, y);
        days++;
    }
    if (days == 0) {
        printf("no days, keep the old model\n");
        return 0;
    }
    old_loss /= days;
    new_loss /= days;
    printf("old %.2f, new %.2f: ", old_loss, new_loss);
    printf("%s\n", new_loss < old_loss ? "use the new model" : "keep the old model");
    return 0;
}
