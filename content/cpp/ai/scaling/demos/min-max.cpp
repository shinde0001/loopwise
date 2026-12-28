#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    const std::vector<double> train{28.0, 32.0, 30.0};
    const double low = *std::min_element(train.begin(), train.end());
    const double high = *std::max_element(train.begin(), train.end());
    for (double v : {28.0, 30.0, 32.0, 36.0}) {
        std::cout << v << " -> " << (v - low) / (high - low) << "\n";
    }
    return 0;
}
