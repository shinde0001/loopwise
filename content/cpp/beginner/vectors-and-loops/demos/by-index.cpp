#include <iostream>
#include <vector>

int main() {
    std::vector<int> loads = {540, 320, 610};
    for (std::size_t i = 0; i < loads.size(); i++) {
        std::cout << loads[i] << "\n";
    }
    return 0;
}
