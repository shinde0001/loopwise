#include <concepts>
#include <iostream>
#include <vector>

template <typename T>
concept Number = std::integral<T> || std::floating_point<T>;

template <Number T>
double average(const std::vector<T>& values) {
    double total = 0;
    for (const T& v : values) {
        total += v;
    }
    return total / values.size();
}

int main() {
    std::vector<int> wind = {30, 45, 52};
    std::vector<double> cold = {-8.5, -3.0};
    std::cout << average(wind) << "\n";
    std::cout << average(cold) << "\n";
    return 0;
}
