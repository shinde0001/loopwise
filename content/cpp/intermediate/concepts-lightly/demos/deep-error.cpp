#include <iostream>
#include <string>
#include <vector>

template <typename T>
double average(const std::vector<T>& values) {
    double total = 0;
    for (const T& v : values) {
        total += v;
    }
    return total / values.size();
}

int main() {
    std::vector<std::string> names = {"Edda", "Kofi"};
    std::cout << average(names) << "\n";
    return 0;
}
