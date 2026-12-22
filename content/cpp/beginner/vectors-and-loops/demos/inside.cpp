#include <iostream>
#include <vector>

int main() {
    std::vector<int> loads = {540, 320, 610};
    for (int load : loads) {
        load += 10;
    }
    for (int& load : loads) {
        load += 10;
    }
    std::cout << loads[0] << "\n";
    return 0;
}
