#include <iostream>

template <typename... Values>
int total(Values... values) {
    return (0 + ... + values);
}

template <typename... Checks>
bool all_ok(Checks... checks) {
    return (checks && ...);
}

int main() {
    std::cout << total(4, 5) << " " << total() << "\n";
    std::cout << all_ok(true, true) << " " << all_ok(true, false) << " " << all_ok() << "\n";
    return 0;
}
