#include <iomanip>
#include <iostream>
#include <limits>
#include <vector>

// One weight, no bias: p = weight * x. Trained on two days.
float train(float rate, int epochs) {
    const std::vector<float> x = {1, 2};
    const std::vector<float> y = {2.1f, 3.9f};
    float weight = 0;
    for (int e = 0; e < epochs; ++e) {
        float slope = 0;
        for (std::size_t i = 0; i < x.size(); ++i) {
            slope += 2 * (weight * x[i] - y[i]) * x[i] / 2;
        }
        weight -= rate * slope;
    }
    return weight;
}

// The loss on the day that the training never saw.
float validation_loss(float weight) {
    float error = weight * 3 - 6.2f;
    return error * error;
}

int main() {
    int epochs = 0;
    float rate = 0;
    float best_rate = 0;
    float best_loss = std::numeric_limits<float>::infinity();
    std::cin >> epochs;
    while (std::cin >> rate) {
        float loss = validation_loss(train(rate, epochs));
        if (loss < best_loss) {
            best_loss = loss;
            best_rate = rate;
        }
    }
    std::cout << std::fixed << std::setprecision(3);
    std::cout << "rate " << best_rate << ", weight " << std::setprecision(2) << train(best_rate, epochs) << "\n";
    return 0;
}
