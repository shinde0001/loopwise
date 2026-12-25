#include <iostream>
#include <optional>

int main() {
    std::optional<int> best;
    std::cout << "Strongest: " << best.value() << " km/h\n";
    return 0;
}
