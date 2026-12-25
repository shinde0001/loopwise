#include <iostream>
#include <string>
#include <vector>

int main() {
    std::vector<std::string> names;
    std::string name = "";
    if (!(std::cin >> name)) {
        std::cout << "nobody\n";
        return 0;
    }
    names.push_back(name);
    const std::string& first = names.front();
    while (std::cin >> name) {
        names.push_back(name);
    }
    std::cout << "first: " << first << ", count: " << names.size() << "\n";
    return 0;
}
