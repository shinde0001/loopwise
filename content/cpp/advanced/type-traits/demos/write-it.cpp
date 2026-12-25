#include <iostream>
#include <type_traits>
#include <vector>

template <typename T>
auto safe_sum(const std::vector<T>& values) {
    static_assert(std::is_arithmetic_v<T>, "safe_sum needs numbers");
    using Sum = std::conditional_t<std::is_integral_v<T>, long long, double>;
    Sum total = 0;
    for (const T& v : values) {
        total += v;
    }
    return total;
}

int main() {
    std::vector<int> guests = {2000000000, 2000000000};
    std::vector<float> rain = {0.5f, 0.25f};
    std::cout << safe_sum(guests) << "\n";
    std::cout << safe_sum(rain) << "\n";
    return 0;
}
