#include <math.h>
#include <stdio.h>

float sigmoid(float z) {
    return 1.0f / (1.0f + expf(-z));
}

float loss_of(float hidden_weight) {
    float hidden = sigmoid(hidden_weight * 1.0f);
    float first = sigmoid(2.0f * hidden - 1.0f) - 1.0f;
    float second = sigmoid(-1.0f * hidden + 0.5f) - 0.0f;
    return (first * first + second * second) / 2;
}

int main(void) {
    float nudge = 0.01f;
    printf("loss at weight 0:       %.4f\n", loss_of(0.0f));
    printf("slope with a nudge:     %.3f\n", (loss_of(nudge) - loss_of(0.0f)) / nudge);
    printf("loss after the step:    %.4f\n", loss_of(0.09375f));
    return 0;
}
