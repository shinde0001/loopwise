#include <iostream>
#include <vector>

int main() {
    std::vector<int> loads = {540, 320, 610};
    for (int load : loads) {
        load = load - 10;
    }
    std::cout << "First load: " << loads.front() << "\n";
    return 0;
}
