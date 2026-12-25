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
    std::cout << "valid: " << temps.size() << "\n";
    return 0;
}
