#include <algorithm>
#include <iostream>
#include <numeric>
#include <vector>

int main() {
    std::vector<double> temps;
    double t = 0;
    while (std::cin >> t) {
        temps.push_back(t);
    }
    std::erase_if(temps, [](double x) { return x < -40 || x > 50; });
    std::cout << "valid: " << temps.size() << "\n";
    if (temps.empty()) {
        std::cout << "no average\n";
    } else {
        double sum = std::accumulate(temps.begin(), temps.end(), 0.0);
        std::cout << "average: " << sum / temps.size() << "\n";
    }
    return 0;
}
