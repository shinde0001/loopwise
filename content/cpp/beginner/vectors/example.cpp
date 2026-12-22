#include <iostream>
#include <vector>

int main() {
    std::vector<int> loads = {540, 320, 610};
    loads.push_back(480);
    loads[1] = 350;

    std::cout << "Rides: " << loads.size() << "\n";
    std::cout << "First: " << loads.front() << "\n";
    std::cout << "Second: " << loads[1] << "\n";
    std::cout << "Last: " << loads.back() << "\n";

    loads.pop_back();
    std::cout << "After pop_back: " << loads.size() << "\n";
    return 0;
}
