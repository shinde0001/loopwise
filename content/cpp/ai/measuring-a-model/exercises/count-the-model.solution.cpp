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
    for (std::size_t k = 1; k < sizes.size(); ++k) {
        parameters += sizes[k - 1] * sizes[k] + sizes[k];
        multiply_adds += sizes[k - 1] * sizes[k];
    }

    std::cout << "Parameters: " << parameters << "\n";
    std::cout << "Multiply-adds: " << multiply_adds << "\n";
    return 0;
}
