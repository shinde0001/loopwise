#include <iostream>
#include <ranges>
#include <vector>

int main() {
    std::vector<int> winds = {12, 45, 30, 52};
    auto loud = [](int w) {
        std::cout << "(look at " << w << ") ";
        return w * 2;
    };
    auto doubled = winds | std::views::transform(loud) | std::views::take(2);
    std::cout << "pipeline made\n";
    for (int d : doubled) {
        std::cout << d << "\n";
    }
    return 0;
}
