#include <stdio.h>

int neuron(float w0, float w1, float bias, int a, int b) {
    return w0 * a + w1 * b + bias > 0.0f;
}

int main(void) {
    printf("a b  any both  answer\n");
    for (int a = 0; a <= 1; a++) {
        for (int b = 0; b <= 1; b++) {
            int any = neuron(1.0f, 1.0f, -0.5f, a, b);
            int both = neuron(1.0f, 1.0f, -1.5f, a, b);
            int answer = neuron(1.0f, -2.0f, -0.5f, any, both);
            printf("%d %d   %d   %d      %d\n", a, b, any, both, answer);
        }
    }
    return 0;
}
