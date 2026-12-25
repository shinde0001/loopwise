#include <iostream>
#include <numeric>
#include <vector>

int main() {
    std::vector<double> rain = {0.5, 0.5, 0.5, 0.5};
    std::cout << std::accumulate(rain.begin(), rain.end(), 0) << "\n";
    std::cout << std::accumulate(rain.begin(), rain.end(), 0.0) << "\n";
    return 0;
}
