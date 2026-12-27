#include <stdio.h>

int parameters(int inputs, int neurons) {
    return neurons * (inputs + 1);
}

int main(void) {
    int hidden = parameters(25, 6);
    int output = parameters(6, 3);
    printf("the line:      %d\n", parameters(1, 1));
    printf("one neuron:    %d\n", parameters(25, 1));
    printf("whole network: %d + %d = %d\n", hidden, output, hidden + output);
    return 0;
}
