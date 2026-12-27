#include <stdio.h>

int parameters(int inputs, int neurons) {
    return neurons * inputs; /* What does every neuron have besides its weights? */
}

int main(void) {
    int inputs = 0;
    int hidden = 0;
    int outputs = 0;
    if (scanf("%d %d %d", &inputs, &hidden, &outputs) != 3) {
        return 1;
    }
    int first = parameters(inputs, hidden);
    int second = parameters(hidden, outputs);
    printf("hidden %d\n", first);
    printf("output %d\n", second);
    printf("all %d\n", first + second);
    printf("bytes %d\n", (first + second) * 4);
    return 0;
}
