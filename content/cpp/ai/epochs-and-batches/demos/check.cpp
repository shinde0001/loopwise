#include <cmath>
#include <iomanip>
#include <iostream>

float sigmoid(float z) {
    return 1.0f / (1.0f + std::exp(-z));
}

float loss_of(float hidden_weight) {
    float hidden = sigmoid(hidden_weight * 1.0f);
    float first = sigmoid(2.0f * hidden - 1.0f) - 1.0f;
    float second = sigmoid(-1.0f * hidden + 0.5f) - 0.0f;
    return (first * first + second * second) / 2;
}

int main() {
    float nudge = 0.01f;
    std::cout << std::fixed;
    std::cout << "loss at weight 0:       " << std::setprecision(4) << loss_of(0.0f) << "\n";
    std::cout << "slope with a nudge:     " << std::setprecision(3) << (loss_of(nudge) - loss_of(0.0f)) / nudge << "\n";
    std::cout << "loss after the step:    " << std::setprecision(4) << loss_of(0.09375f) << "\n";
    return 0;
}
