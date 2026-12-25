#include <iostream>
#include <optional>

int main() {
    std::optional<int> full = 52;
    std::optional<int> empty;
    std::cout << full.value_or(0) << "\n";
    std::cout << empty.value_or(0) << "\n";
    std::cout << full.has_value() << " " << empty.has_value() << "\n";
    return 0;
}
