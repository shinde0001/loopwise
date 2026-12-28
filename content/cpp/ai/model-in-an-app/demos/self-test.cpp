#include <cmath>
#include <iostream>

struct Line {
    float mean;
    float spread;
    float weight;
    float bias;
};

float predict(const Line& m, float visitors) {
    return m.weight * (visitors - m.mean) / m.spread + m.bias;
}

bool self_test(const Line& m) {
    return std::fabs(predict(m, 100) - 3.0f) < 0.01f && std::fabs(predict(m, 400) - 9.0f) < 0.01f;
}

int main() {
    const Line good = {250, 100, 2, 6};
    const Line swapped = {250, 100, 6, 2};
    std::cout << "good file:    " << (self_test(good) ? "start" : "do not start") << "\n";
    std::cout << "swapped file: " << (self_test(swapped) ? "start" : "do not start") << "\n";
    return 0;
}
