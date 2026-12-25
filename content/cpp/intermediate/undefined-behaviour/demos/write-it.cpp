#include <iostream>
#include <vector>

int main() {
    std::vector<int> wind = {35, 62, 18};
    for (std::size_t i = 0; i <= wind.size(); i++) {
        std::cout << wind[i] << "\n";
    }
    return 0;
}
