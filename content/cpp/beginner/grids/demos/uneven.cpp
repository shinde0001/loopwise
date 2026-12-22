#include <iostream>
#include <vector>

int main() {
    std::vector<std::vector<int>> loads;
    loads.push_back({540, 320, 610});
    loads.push_back({75});
    loads.push_back({});
    for (std::size_t r = 0; r < loads.size(); r++) {
        std::cout << "Car " << r + 1 << ": " << loads[r].size() << " rides\n";
    }
    return 0;
}
