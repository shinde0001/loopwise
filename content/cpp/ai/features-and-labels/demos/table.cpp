#include <array>
#include <iostream>

int main() {
    const std::array<int, 4> guests{1, 2, 3, 4};
    const std::array<int, 4> queue{3, 5, 7, 9};
    for (std::size_t i = 0; i < guests.size(); ++i) {
        std::cout << "known: " << guests[i] * 100 << " guests   wanted: " << queue[i] << " minutes\n";
    }
    return 0;
}
