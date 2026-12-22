#include <iostream>
#include <vector>

int main() {
    std::vector<std::vector<int>> guests;
    guests.at(0).push_back(12);
    std::cout << guests.size() << "\n";
    return 0;
}
