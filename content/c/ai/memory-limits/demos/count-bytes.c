#include <stdint.h>
#include <stdio.h>

enum { INPUTS = 25, HIDDEN = 8, OUTPUTS = 3 };

int main(void) {
    int hidden_weights = INPUTS * HIDDEN;
    int output_weights = HIDDEN * OUTPUTS;
    int biases = HIDDEN + OUTPUTS;
    int all = hidden_weights + output_weights + biases;

    printf("weights into the hidden neurons: %d\n", hidden_weights);
    printf("weights into the outputs:        %d\n", output_weights);
    printf("biases:                          %d\n", biases);
    printf("numbers in the network:          %d\n", all);
    printf("bytes as float:                  %zu\n", all * sizeof(float));
    printf("bytes as int8_t:                 %zu\n", all * sizeof(int8_t));
    return 0;
}
