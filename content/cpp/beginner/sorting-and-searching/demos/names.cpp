#include <algorithm>
#include <iostream>
#include <string>
#include <vector>

int main() {
    std::vector<std::string> names = {"rafael", "Zoe", "Edda", "anna"};
    std::sort(names.begin(), names.end());
    for (const auto& name : names) { std::cout << name << " "; }
    std::cout << "\n";
    return 0;
}
