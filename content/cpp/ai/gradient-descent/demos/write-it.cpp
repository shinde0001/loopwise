#include <array>
#include <iomanip>
#include <iostream>

const std::array<float, 4> x = {1.0f, 2.0f, 3.0f, 4.0f};
const std::array<float, 4> y = {3.0f, 5.0f, 7.0f, 9.0f};

float loss_of(float weight, float bias) {
    float sum = 0.0f;
    for (int i = 0; i < 4; i++) {
        float miss = weight * x[i] + bias - y[i];
        sum += miss * miss;
    }
    return sum / 4;
}

float direct_slope(float weight, float bias) {
    float sum = 0.0f;
    for (int i = 0; i < 4; i++) {
        float miss = weight * x[i] + bias - y[i];
        sum += 2 * miss * x[i];
    }
    return sum / 4;
}

int main() {
    float nudge = 0.01f;
    float bias = 1.0f;
    std::cout << std::fixed << std::setprecision(1);
    for (int k = 0; k <= 4; k++) {
        float weight = static_cast<float>(k);
        float felt = (loss_of(weight + nudge, bias) - loss_of(weight, bias)) / nudge;
        std::cout << "weight " << std::setprecision(0) << weight << std::setprecision(1)
                  << ": nudge " << std::setw(6) << felt << ", direct " << std::setw(6)
                  << direct_slope(weight, bias) << "\n";
    }
    return 0;
}
