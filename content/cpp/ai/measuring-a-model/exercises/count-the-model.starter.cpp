#include <iostream>
#include <vector>

int main() {
    std::size_t count = 0;
    std::cin >> count;
    std::vector<std::size_t> sizes(count);
    for (std::size_t& size : sizes) {
        std::cin >> size;
    }

    std::size_t parameters = 0;
    std::size_t multiply_adds = 0;
    // Go through the layers. Layer k takes sizes[k - 1] numbers in and gives sizes[k] numbers out.

    std::cout << "Parameters: " << parameters << "\n";
    std::cout << "Multiply-adds: " << multiply_adds << "\n";
    return 0;
}
