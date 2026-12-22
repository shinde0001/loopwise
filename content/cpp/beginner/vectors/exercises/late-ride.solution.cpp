#include <iostream>
#include <vector>

int main() {
    std::vector<int> loads = {540, 320, 610};
    loads[1] = 350;
    loads.push_back(480);

    std::cout << "Second: " << loads[1] << "\n";
    std::cout << "Rides: " << loads.size() << "\n";
    std::cout << "Last: " << loads.back() << "\n";
    return 0;
}
