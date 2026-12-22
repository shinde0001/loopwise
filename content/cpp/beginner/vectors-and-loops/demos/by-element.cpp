#include <iostream>
#include <vector>

int main() {
    std::vector<int> loads = {540, 320, 610};
    for (int load : loads) {
        std::cout << load << "\n";
    }
    return 0;
}
