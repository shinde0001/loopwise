#include <iostream>
#include <vector>

int main() {
    std::vector<int> loads = {540, 320, 610};
    int total = 0;
    for (std::size_t i = 0; i <= loads.size(); i++) {
        total += loads[i];
    }
    std::cout << "Total: " << total << "\n";
    return 0;
}
