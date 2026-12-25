#include <iostream>
#include <vector>

int main() {
    std::vector<int> line = {101, 102, 103};
    auto first = line.begin();
    line.push_back(104);
    std::cout << *first << "\n";
    return 0;
}
