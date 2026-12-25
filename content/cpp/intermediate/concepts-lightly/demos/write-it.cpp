#include <concepts>
#include <iostream>
#include <string>
#include <vector>

template <std::equality_comparable T>
int count_of(const std::vector<T>& values, const T& wanted) {
    int count = 0;
    for (const T& v : values) {
        if (v == wanted) {
            count++;
        }
    }
    return count;
}

int main() {
    std::vector<std::string> status = {"ok", "slow", "ok", "ok"};
    std::vector<int> wind = {40, 35, 40};
    std::string ok = "ok";
    std::cout << count_of(status, ok) << " " << count_of(wind, 40) << "\n";
    return 0;
}
