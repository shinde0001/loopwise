#include <iostream>
#include <string>
#include <vector>

template <typename T>
T largest(const std::vector<T>& values) {
    T best = values.at(0);
    for (const T& v : values) {
        if (best < v) {
            best = v;
        }
    }
    return best;
}

int main() {
    std::vector<int> wind = {35, 62, 18};
    std::vector<double> cold = {-8.5, -3.0, -12.0};
    std::vector<std::string> names = {"Edda", "Rafael", "Kofi"};
    std::cout << largest(wind) << "\n";
    std::cout << largest(cold) << "\n";
    std::cout << largest(names) << "\n";
    return 0;
}
