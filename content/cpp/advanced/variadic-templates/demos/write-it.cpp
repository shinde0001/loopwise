#include <iostream>

template <typename... Values>
bool all_below(int limit, Values... values) {
    return ((values < limit) && ...);
}

template <typename... Values>
int count_above(int limit, Values... values) {
    return (0 + ... + (values > limit ? 1 : 0));
}

int main() {
    std::cout << all_below(60, 40, 55, 62) << "\n";
    std::cout << count_above(50, 40, 55, 62, 71) << "\n";
    return 0;
}
