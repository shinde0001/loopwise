#include <iostream>
#include <string>
#include <vector>

template <typename T>
int count_above(const std::vector<T>& values, const T& limit) {
    int count = 0;
    for (const T& v : values) {
        if (limit < v) {
            count++;
        }
    }
    return count;
}

int main() {
    std::vector<int> wind = {35, 62, 18, 48};
    std::vector<std::string> names = {"Edda", "Rafael", "Kofi"};
    std::string kofi = "Kofi";
    std::cout << count_above(wind, 40) << "\n";
    std::cout << count_above(names, kofi) << "\n";
    return 0;
}
