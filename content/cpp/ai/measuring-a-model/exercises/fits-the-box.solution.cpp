#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::size_t budget = 0;
    std::size_t count = 0;
    std::cin >> budget >> count;
    std::vector<std::size_t> sizes(count);
    for (std::size_t& size : sizes) {
        std::cin >> size;
    }

    std::size_t parameters = 0;
    std::size_t biggest_pair = 0;
    for (std::size_t k = 1; k < sizes.size(); ++k) {
        parameters += sizes[k - 1] * sizes[k] + sizes[k];
        biggest_pair = std::max(biggest_pair, sizes[k - 1] + sizes[k]);
    }

    std::size_t weights = parameters * sizeof(float);
    std::size_t working = biggest_pair * sizeof(float);
    std::size_t total = weights + working;
    std::cout << "Weights: " << weights << " bytes\n";
    std::cout << "Working memory: " << working << " bytes\n";
    std::cout << "Total: " << total << " bytes\n";
    if (total <= budget) {
        std::cout << "Fits, " << budget - total << " bytes left\n";
    } else {
        std::cout << "Too big by " << total - budget << " bytes\n";
    }
    return 0;
}
