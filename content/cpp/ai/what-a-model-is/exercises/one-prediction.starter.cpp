#include <iomanip>
#include <iostream>

float predict(float weight, float bias, float x) {
    return 0.0f;  // the weight times the input, plus the bias
}

int main() {
    float weight = 0.0f;
    float bias = 0.0f;
    float x = 0.0f;
    std::cin >> weight >> bias >> x;
    std::cout << std::fixed << std::setprecision(2);
    std::cout << "minutes " << predict(weight, bias, x) << "\n";
    return 0;
}
