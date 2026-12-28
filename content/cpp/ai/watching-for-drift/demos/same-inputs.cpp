#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <string>

float predict(float x) {
    return 2 * x + 1;
}

void report(const std::string& name, const std::array<float, 4>& x, const std::array<float, 4>& y) {
    float inputs = 0;
    float wrong = 0;
    for (int i = 0; i < 4; ++i) {
        inputs += x[i] / 4;
        wrong += std::fabs(predict(x[i]) - y[i]) / 4;
    }
    std::cout << name << " mean input " << inputs << ", mean mistake " << wrong << " minutes\n";
}

int main() {
    const std::array<float, 4> x = {1, 2, 3, 4};
    const std::array<float, 4> before = {3, 5, 7, 9};
    const std::array<float, 4> after = {2, 3, 4, 5};
    std::cout << std::fixed << std::setprecision(1);
    report("before the new turnstile:", x, before);
    report("after the new turnstile: ", x, after);
    return 0;
}
